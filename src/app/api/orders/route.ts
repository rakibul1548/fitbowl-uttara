import { NextRequest, NextResponse } from 'next/server';
import { z } from 'zod';
import { createOrder, getProducts, INITIAL_DELIVERY_AREAS } from '@/lib/supabase/service';
import { OrderItem } from '@/types/database';

const orderSchema = z.object({
  customerName: z.string().min(2, 'Name must be at least 2 characters'),
  customerPhone: z
    .string()
    .regex(
      /^(\+?88)?01[3-9]\d{8}$/,
      'Please enter a valid 11-digit Bangladeshi phone number (e.g. 017XXXXXXXX)'
    ),
  deliveryAddress: z.string().min(5, 'Please provide full house, road, and sector details'),
  deliveryAreaId: z.string().min(1, 'Please select your delivery sector'),
  notes: z.string().optional(),
  items: z
    .array(
      z.object({
        productId: z.string(),
        quantity: z.number().int().positive(),
        selectedAddOns: z.array(
          z.object({
            id: z.string(),
            name: z.string(),
            price: z.number(),
          })
        ).optional(),
      })
    )
    .min(1, 'Cart cannot be empty'),
});

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const validated = orderSchema.parse(body);

    // Fetch verified products for server-side price validation
    const dbProducts = await getProducts();
    const deliveryArea =
      INITIAL_DELIVERY_AREAS.find((a) => a.id === validated.deliveryAreaId) ||
      INITIAL_DELIVERY_AREAS[1];

    let subtotal = 0;
    const verifiedOrderItems: OrderItem[] = [];

    for (const item of validated.items) {
      const prod = dbProducts.find((p) => p.id === item.productId);
      if (!prod) {
        return NextResponse.json(
          { error: `Product ID "${item.productId}" is invalid or no longer available.` },
          { status: 400 }
        );
      }

      if (!prod.is_available) {
        return NextResponse.json(
          { error: `"${prod.name}" is currently sold out.` },
          { status: 400 }
        );
      }

      let itemUnitPrice = Number(prod.price);
      const verifiedAddOns = [];

      if (item.selectedAddOns && item.selectedAddOns.length > 0) {
        for (const addon of item.selectedAddOns) {
          const dbAddon = prod.add_ons?.find((a) => a.id === addon.id);
          if (dbAddon && dbAddon.is_available) {
            itemUnitPrice += Number(dbAddon.price);
            verifiedAddOns.push({
              id: dbAddon.id,
              name: dbAddon.name,
              price: Number(dbAddon.price),
            });
          }
        }
      }

      const itemTotalPrice = itemUnitPrice * item.quantity;
      subtotal += itemTotalPrice;

      verifiedOrderItems.push({
        product_id: prod.id,
        product_name: prod.name,
        unit_price: itemUnitPrice,
        quantity: item.quantity,
        add_ons: verifiedAddOns,
        total_price: itemTotalPrice,
      });
    }

    const deliveryFee = deliveryArea.delivery_fee;
    const totalAmount = subtotal + deliveryFee;

    // Create order through service layer
    const created = await createOrder({
      customer_name: validated.customerName,
      customer_phone: validated.customerPhone,
      delivery_address: validated.deliveryAddress,
      delivery_area: deliveryArea.name,
      notes: validated.notes || '',
      subtotal,
      delivery_fee: deliveryFee,
      total_amount: totalAmount,
      payment_method: 'Cash on Delivery',
      payment_status: 'Pending',
      status: 'Pending',
      items: verifiedOrderItems,
    });

    return NextResponse.json({
      success: true,
      order: created,
    });
  } catch (err: any) {
    console.error('Order creation error:', err);
    if (err instanceof z.ZodError) {
      const anyErr = err as any;
      const firstIssue = anyErr.issues?.[0]?.message || anyErr.errors?.[0]?.message;
      return NextResponse.json(
        { error: firstIssue || 'Validation failed. Please verify your phone number and address.' },
        { status: 422 }
      );
    }
    return NextResponse.json(
      { error: err.message || 'Internal server error processing order' },
      { status: 500 }
    );
  }
}
