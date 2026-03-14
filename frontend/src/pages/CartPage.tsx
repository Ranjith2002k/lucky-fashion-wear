import { Link } from "react-router-dom";
import { Minus, Plus, X } from "lucide-react";
import { useStore } from "@/context/StoreContext";

const CartPage = () => {
  const { cart, updateQuantity, removeFromCart, cartTotal, clearCart } = useStore();

  if (cart.length === 0) {
    return (
      <main className="pt-24 min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="font-display text-3xl mb-4 tracking-wider">Your Bag is Empty</h1>
          <p className="font-body text-sm text-muted-foreground mb-8">Add something beautiful to your bag</p>
          <Link
            to="/shop"
            className="inline-block font-body text-xs tracking-[0.2em] uppercase border border-foreground px-10 py-4 hover:bg-foreground hover:text-background transition-colors"
          >
            Continue Shopping
          </Link>
        </div>
      </main>
    );
  }

  return (
    <main className="pt-20 lg:pt-24 min-h-screen">
      <div className="container mx-auto px-4 lg:px-8 py-8">
        <h1 className="font-display text-3xl md:text-4xl tracking-wider mb-10">Shopping Bag</h1>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
          {/* Cart items */}
          <div className="lg:col-span-2 space-y-0">
            {cart.map((item) => (
              <div key={`${item.product.id}-${item.size}`} className="flex gap-4 py-6 border-b border-border">
                <Link to={`/product/${item.product.id}`} className="w-24 h-32 bg-secondary shrink-0 overflow-hidden">
                  <img src={item.product.image} alt={item.product.name} className="w-full h-full object-cover" />
                </Link>
                <div className="flex-1 flex flex-col justify-between">
                  <div>
                    <div className="flex justify-between">
                      <Link to={`/product/${item.product.id}`} className="font-body text-sm">{item.product.name}</Link>
                      <button onClick={() => removeFromCart(item.product.id, item.size)} className="text-muted-foreground hover:text-foreground">
                        <X size={16} />
                      </button>
                    </div>
                    <p className="font-body text-xs text-muted-foreground mt-1">Size: {item.size}</p>
                  </div>
                  <div className="flex items-center justify-between">
                    <div className="inline-flex items-center border border-border">
                      <button onClick={() => updateQuantity(item.product.id, item.size, item.quantity - 1)} className="p-2 hover:bg-secondary">
                        <Minus size={12} />
                      </button>
                      <span className="font-body text-xs w-8 text-center">{item.quantity}</span>
                      <button onClick={() => updateQuantity(item.product.id, item.size, item.quantity + 1)} className="p-2 hover:bg-secondary">
                        <Plus size={12} />
                      </button>
                    </div>
                    <span className="font-body text-sm">${item.product.price * item.quantity}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Summary */}
          <div className="bg-secondary p-6 lg:p-8 h-fit lg:sticky lg:top-28">
            <h2 className="font-display text-xl tracking-wider mb-6">Order Summary</h2>
            <div className="space-y-3 font-body text-sm">
              <div className="flex justify-between">
                <span className="text-muted-foreground">Subtotal</span>
                <span>${cartTotal}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Shipping</span>
                <span>{cartTotal >= 200 ? "Free" : "$15"}</span>
              </div>
              <div className="border-t border-border pt-3 flex justify-between font-medium">
                <span>Total</span>
                <span>${cartTotal >= 200 ? cartTotal : cartTotal + 15}</span>
              </div>
            </div>
            <button className="w-full mt-6 bg-foreground text-background font-body text-xs tracking-[0.15em] uppercase py-4 hover:bg-accent transition-colors">
              Checkout
            </button>
            <Link to="/shop" className="block text-center mt-4 font-body text-xs text-muted-foreground underline">
              Continue Shopping
            </Link>
          </div>
        </div>
      </div>
    </main>
  );
};

export default CartPage;
