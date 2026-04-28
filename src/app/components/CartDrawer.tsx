import { useCart } from '../contexts/CartContext';
import { X, Minus, Plus, ShoppingBag } from 'lucide-react';

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
}

export function CartDrawer({ isOpen, onClose }: CartDrawerProps) {
  const { cart, updateQuantity, getTotalPrice, clearCart } = useCart();

  const handleWhatsAppOrder = () => {
    if (cart.length === 0) return;

    let message = 'Hi, I’d like to order from The Kame Hut. Here are my items:\n\n';

    cart.forEach((item) => {
      const priceLabel = item.priceLabels?.[item.selectedPriceIndex]
        ? ` (${item.priceLabels[item.selectedPriceIndex]})`
        : '';
      const itemTotal = item.prices[item.selectedPriceIndex] * item.quantity;
      message += `- ${item.name}${priceLabel} x${item.quantity} = ₹${itemTotal}\n`;
    });

    message += `\n*Total: ₹${getTotalPrice()}*`;

    const encodedMessage = encodeURIComponent(message);
    window.open(`https://wa.me/919759999820?text=${encodedMessage}`, '_blank');
  };

  return (
    <>
      {isOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-40 transition-opacity"
          onClick={onClose}
        />
      )}

      <div
        className={`fixed top-0 right-0 h-full w-full max-w-md bg-[#FBF3E8] shadow-2xl z-50 transform transition-transform duration-300 ${
          isOpen ? 'translate-x-0' : 'translate-x-full'
        }`}
      >
        <div className="flex flex-col h-full border-l border-[#d8cbb5]">
          <div className="flex items-center justify-between p-6 border-b border-[#d8cbb5]">
            <div className="flex items-center gap-3">
              <ShoppingBag className="w-8 h-8 text-[#F3A903]" />
              <h2 className="text-3xl font-black text-[#3B2B24] brand-font tracking-tight">Your Cart</h2>
            </div>
            <button
              onClick={onClose}
              className="p-2 hover:bg-[#E8DCC8] rounded-full transition-colors text-[#3B2B24]"
            >
              <X className="w-6 h-6" />
            </button>
          </div>

          <div className="flex-1 overflow-y-auto p-6">
            {cart.length === 0 ? (
              <div className="flex flex-col items-center justify-center h-full text-center">
                <ShoppingBag className="w-20 h-20 text-[#E8DCC8] mb-4" />
                <p className="text-[#3B2B24]/60 text-lg font-medium">Your cart is empty</p>
                <p className="text-[#3B2B24]/40 text-sm mt-2">Add some delicious items to get started!</p>
              </div>
            ) : (
              <div className="space-y-4">
                {cart.map((item, index) => {
                  const priceLabel = item.priceLabels?.[item.selectedPriceIndex];
                  return (
                    <div
                      key={`${item.id}-${item.selectedPriceIndex}-${index}`}
                      className="bg-[#E8DCC8] rounded-[24px] p-4 shadow-sm border border-[#d8cbb5]"
                    >
                      <div className="flex gap-4">
                        <img
                          src={item.image}
                          alt={item.name}
                          className="w-20 h-20 rounded-xl object-cover"
                        />
                        <div className="flex-1">
                          <h3 className="font-bold text-[#3B2B24] brand-font leading-tight">{item.name}</h3>
                          {priceLabel && (
                            <p className="text-xs text-[#3B2B24]/60 mt-1">{priceLabel}</p>
                          )}
                          <p className="text-[#F3A903] font-bold mt-1 bg-[#3B2B24] inline-block px-2 py-0.5 rounded-md text-sm">
                            ₹{item.prices[item.selectedPriceIndex]}
                          </p>
                        </div>
                      </div>

                      <div className="flex items-center justify-between mt-4">
                        <div className="flex items-center gap-3 bg-[#FBF3E8] rounded-xl p-1 border border-[#d8cbb5]">
                          <button
                            onClick={() =>
                              updateQuantity(item.id, item.selectedPriceIndex, item.quantity - 1)
                            }
                            className="w-8 h-8 flex items-center justify-center rounded-lg hover:bg-[#E8DCC8] transition-colors text-[#3B2B24]"
                          >
                            <Minus className="w-4 h-4" />
                          </button>
                          <span className="w-8 text-center font-bold text-[#3B2B24]">{item.quantity}</span>
                          <button
                            onClick={() =>
                              updateQuantity(item.id, item.selectedPriceIndex, item.quantity + 1)
                            }
                            className="w-8 h-8 flex items-center justify-center rounded-lg hover:bg-[#E8DCC8] transition-colors text-[#3B2B24]"
                          >
                            <Plus className="w-4 h-4" />
                          </button>
                        </div>
                        <p className="font-bold text-[#3B2B24] text-lg">
                          ₹{item.prices[item.selectedPriceIndex] * item.quantity}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>

          {cart.length > 0 && (
            <div className="border-t border-[#d8cbb5] p-6 bg-[#FBF3E8]">
              <div className="flex justify-between items-center mb-6">
                <span className="text-lg font-bold text-[#3B2B24]">Total</span>
                <span className="text-3xl font-black text-[#3B2B24] brand-font">₹{getTotalPrice()}</span>
              </div>

              <button
                onClick={handleWhatsAppOrder}
                className="w-full bg-[#F3A903] hover:bg-[#e09a00] text-[#3B2B24] py-4 rounded-2xl font-bold text-lg transition-all active:scale-[0.98] shadow-md flex justify-center items-center gap-2 mb-3"
              >
                Order via WhatsApp
              </button>

              <button
                onClick={clearCart}
                className="w-full text-[#3B2B24]/60 hover:text-[#3B2B24] py-2 font-bold transition-colors"
              >
                Clear Cart
              </button>
            </div>
          )}
        </div>
      </div>
    </>
  );
}
