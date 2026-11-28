import { NextRequest, NextResponse } from 'next/server';
import { z } from 'zod';
import {
  serverGetOrders,
  serverCreateOrder,
  serverUpdateOrderStatus,
  serverDeleteOrder,
  serverGetProducts,
  serverGetSettings,
} from '@/lib/server/store';
import {
  sendOrderNotificationEmail,
  DEFAULT_NOTIFICATION_EMAIL,
} from '@/lib/server/email';
import { INITIAL_DELIVERY_AREAS } from '@/lib/constants/seed';
import { calculateDeliveryFee } from '@/lib/delivery';
import { OrderItem, OrderStatus } from '@/types/database';

export const dynamic = 'force-dynamic';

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
        variantId: z.string().optional(),
        quantity: z.number().int().positive(),
        selectedAddOns: z
          .array(
            z.object({
              id: z.string(),
              name: z.string(),
              price: z.number(),
            })
          )
          .optional(),
      })
    )
    .min(1, 'Cart cannot be empty'),
});

export async function GET() {
  try {
    const orders = await serverGetOrders();
    return NextResponse.json(
      { success: true, orders },
      { headers: { 'Cache-Control': 'no-store, max-age=0' } }
    );
  } catch (err: any) {
    console.error('GET /api/orders error:', err);
    return NextResponse.json({ error: 'Failed to load orders' }, { status: 500 });
  }
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const validated = orderSchema.parse(body);

    const dbProducts = await serverGetProducts();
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

      const resolvedVariant = prod.variants?.length
        ? prod.variants.find((v) => v.id === item.variantId) || prod.variants[0]
        : null;

      let itemUnitPrice = resolvedVariant ? Number(resolvedVariant.price) : Number(prod.price);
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
        product_name: resolvedVariant ? `${prod.name} (${resolvedVariant.name})` : prod.name,
        unit_price: itemUnitPrice,
        quantity: item.quantity,
        add_ons: verifiedAddOns,
        total_price: itemTotalPrice,
      });
    }

    const settings = await serverGetSettings();
    const deliveryCalc = calculateDeliveryFee(subtotal, settings.delivery_rules);
    const deliveryFee = deliveryCalc.fee;
    const totalAmount = subtotal + deliveryFee;

    const created = await serverCreateOrder({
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

    // Send admin notification email (non-blocking if unconfigured)
    let emailNotification = null;
    try {
      if (settings.brand_info.email_notifications_enabled !== false) {
        const targetEmail =
          settings.brand_info.notification_email || DEFAULT_NOTIFICATION_EMAIL;
        emailNotification = await sendOrderNotificationEmail(created, targetEmail);
      }
    } catch (emailErr) {
      console.error('Order email notification error:', emailErr);
    }

    return NextResponse.json({
      success: true,
      order: created,
      emailNotification,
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

const statusSchema = z.object({
  orderId: z.string().min(1),
  status: z.enum([
    'Pending',
    'Confirmed',
    'Preparing',
    'Out for Delivery',
    'Delivered',
    'Cancelled',
  ]),
});

export async function PATCH(req: NextRequest) {
  try {
    const body = await req.json();
    const { orderId, status } = statusSchema.parse(body);
    const updated = await serverUpdateOrderStatus(orderId, status as OrderStatus);
    return NextResponse.json({ success: true, order: updated });
  } catch (err: any) {
    console.error('PATCH /api/orders error:', err);
    return NextResponse.json(
      { error: err.message || 'Failed to update order status' },
      { status: 400 }
    );
  }
}

export async function DELETE(req: NextRequest) {
  try {
    const { searchParams } = new URL(req.url);
    let orderId = searchParams.get('id');
    if (!orderId) {
      const body = await req.json().catch(() => null);
      orderId = body?.orderId || null;
    }
    if (!orderId) {
      return NextResponse.json({ error: 'Order ID is required' }, { status: 400 });
    }
    const deleted = await serverDeleteOrder(orderId);
    if (!deleted) {
      return NextResponse.json({ error: 'Order not found' }, { status: 404 });
    }
    return NextResponse.json({ success: true });
  } catch (err: any) {
    console.error('DELETE /api/orders error:', err);
    return NextResponse.json(
      { error: err.message || 'Failed to delete order' },
      { status: 500 }
    );
  }
}
