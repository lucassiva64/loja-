export default function LojaSillviaa() {
  const initialProducts = [
    { id: 1, name: "Garrafa Térmica Inox 500ml", price: 89.9, compareAt: 129.9, image: "https://images.unsplash.com/photo-1561212044-bac5ef688a07?q=80&w=1200&auto=format&fit=crop", tag: "Top Seller" },
    { id: 2, name: "Fone Bluetooth Pro", price: 159.9, compareAt: 229.9, image: "https://images.unsplash.com/photo-1518442075595-403d0e5b0f00?q=80&w=1200&auto=format&fit=crop", tag: "Oferta" },
    { id: 3, name: "Relógio Smart Fit", price: 199.9, compareAt: 299.9, image: "https://images.unsplash.com/photo-1516570161787-2fd917215a3d?q=80&w=1200&auto=format&fit=crop", tag: "Novo" },
    { id: 4, name: "Luminária LED Touch", price: 79.9, compareAt: 119.9, image: "https://images.unsplash.com/photo-1467043198406-dc953a3defa7?q=80&w=1200&auto=format&fit=crop", tag: "Eco" },
    { id: 5, name: "Mini Massageador Pocket", price: 99.9, compareAt: 149.9, image: "https://images.unsplash.com/photo-1599050751734-c6a29a6b0b60?q=80&w=1200&auto=format&fit=crop", tag: "Bem-estar" },
    { id: 6, name: "Cabo Magnético 3em1", price: 49.9, compareAt: 69.9, image: "https://images.unsplash.com/photo-1517423440428-a5a00ad493e8?q=80&w=1200&auto=format&fit=crop", tag: "Essencial" }
  ];

  const [cart, setCart] = React.useState([]);
  const [openCart, setOpenCart] = React.useState(false);
  const [query, setQuery] = React.useState("");
  const [products] = React.useState(initialProducts);
  const [showCheckout, setShowCheckout] = React.useState(false);

  const filtered = products.filter(p => p.name.toLowerCase().includes(query.toLowerCase()));

  function addToCart(product){
    setCart(prev => {
      const existing = prev.find(i => i.id === product.id);
      if (existing) {
        return prev.map(i => i.id===product.id ? { ...i, qty: i.qty+1 } : i);
      }
      return [...prev, { ...product, qty: 1 }];
    });
    setOpenCart(true);
  }
  function inc(id){ setCart(prev => prev.map(i => i.id===id ? { ...i, qty: i.qty+1 } : i)); }
  function dec(id){ setCart(prev => prev.flatMap(i => i.id===id ? (i.qty>1 ? [{ ...i, qty: i.qty-1 }] : []) : [i])); }
  function removeItem(id){ setCart(prev => prev.filter(i => i.id!==id)); }

  const subtotal = cart.reduce((s,i)=> s + i.price*i.qty, 0);

  return (
    <div className="min-h-screen bg-white text-neutral-900">
      {/* Header */}
      <header className="sticky top-0 z-30 bg-white/80 backdrop-blur border-b">
        <div className="max-w-6xl mx-auto px-4 py-3 flex items-center gap-4">
          <div className="flex items-center gap-2">
            <div className="w-9 h-9 rounded-2xl bg-black text-white grid place-items-center font-bold">S</div>
            <div className="leading-tight">
              <p className="font-bold text-lg tracking-tight">sillviaa</p>
              <p className="text-xs text-neutral-500 -mt-1">loja oficial</p>
            </div>
          </div>

          <div className="flex-1" />

          <div className="hidden md:flex items-center gap-6 text-sm">
            <a href="#colecoes" className="hover:underline">Coleções</a>
            <a href="#ofertas" className="hover:underline">Ofertas</a>
            <a href="#contato" className="hover:underline">Contato</a>
          </div>

          <div className="flex items-center gap-2">
            <input
              value={query}
              onChange={e=>setQuery(e.target.value)}
              placeholder="Buscar produtos..."
              className="hidden md:block px-3 py-2 rounded-xl border focus:outline-none focus:ring w-64"
            />
            <button onClick={()=>setOpenCart(v=>!v)} className="px-3 py-2 rounded-xl border hover:shadow">
              Carrinho ({cart.reduce((s,i)=>s+i.qty,0)})
            </button>
          </div>
        </div>
      </header>

      {/* Hero */}
      <section className="bg-neutral-50 border-b">
        <div className="max-w-6xl mx-auto px-4 py-14 grid md:grid-cols-2 gap-10 items-center">
          <div>
            <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight">Dropshipping simples, frete rápido.</h1>
            <p className="mt-3 text-neutral-600">Produtos curados e prontos para enviar direto do fornecedor. Compre com segurança na <span className="font-semibold">sillviaa</span>.</p>
            <div className="mt-6 flex gap-3">
              <a href="#produtos" className="px-5 py-3 rounded-2xl bg-black text-white hover:opacity-90">Ver novidades</a>
              <a href="#ofertas" className="px-5 py-3 rounded-2xl border hover:shadow">Ofertas da semana</a>
            </div>
            <ul className="mt-6 text-sm text-neutral-600 grid grid-cols-2 gap-2">
              <li>✓ Garantia de recebimento</li>
              <li>✓ Pagamento seguro</li>
              <li>✓ Suporte via WhatsApp</li>
              <li>✓ 7 dias para trocas</li>
            </ul>
          </div>
          <img src="https://images.unsplash.com/photo-1542291026-7eec264c27ff?q=80&w=1600&auto=format&fit=crop" alt="Hero" className="rounded-3xl shadow"/>
        </div>
      </section>

      {/* Produtos */}
      <section id="produtos" className="max-w-6xl mx-auto px-4 py-12">
        <div className="flex items-end justify-between mb-6">
          <div>
            <h2 className="text-2xl font-bold">Produtos em destaque</h2>
            <p className="text-sm text-neutral-600">Envio direto do fornecedor parceiro.</p>
          </div>
        </div>

        <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-6">
          {filtered.map(p => (
            <article key={p.id} className="group border rounded-2xl p-3 hover:shadow transition">
              <div className="relative">
                <img src={p.image} alt={p.name} className="aspect-[4/3] w-full object-cover rounded-xl"/>
                <span className="absolute top-3 left-3 text-xs bg-black/80 text-white px-2 py-1 rounded-full">{p.tag}</span>
              </div>
              <h3 className="mt-3 font-semibold group-hover:underline leading-tight">{p.name}</h3>
              <div className="mt-1 flex items-center gap-2">
                <span className="font-bold">R$ {p.price.toFixed(2)}</span>
                <span className="text-xs line-through text-neutral-500">R$ {p.compareAt.toFixed(2)}</span>
              </div>
              <button onClick={()=>addToCart(p)} className="mt-3 w-full px-4 py-2 rounded-xl bg-black text-white hover:opacity-90">Adicionar ao carrinho</button>
            </article>
          ))}
        </div>
      </section>

      {/* CTA newsletter */}
      <section className="max-w-6xl mx-auto px-4 pb-16">
        <div className="rounded-3xl border p-6 md:p-8 grid md:grid-cols-2 gap-6 items-center">
          <div>
            <h3 className="text-xl font-bold">Ganhe 5% OFF na primeira compra</h3>
            <p className="text-sm text-neutral-600">Assine a newsletter e receba cupons e ofertas. (Integre com Formspree, Brevo ou Mailchimp)</p>
          </div>
          <form action="https://formspree.io/f/SEU_ENDPOINT" method="POST" className="flex gap-3">
            <input name="email" type="email" required placeholder="Seu e-mail" className="flex-1 px-3 py-2 rounded-xl border"/>
            <button className="px-5 py-2 rounded-xl bg-black text-white">Quero desconto</button>
          </form>
        </div>
      </section>

      {/* Footer */}
      <footer id="contato" className="border-t">
        <div className="max-w-6xl mx-auto px-4 py-10 grid md:grid-cols-4 gap-6 text-sm">
          <div>
            <p className="font-bold">sillviaa</p>
            <p className="text-neutral-600 mt-2">Loja de importados e utilidades do dia a dia.</p>
          </div>
          <div>
            <p className="font-semibold">Atendimento</p>
            <p className="text-neutral-600 mt-2">WhatsApp: (00) 00000-0000</p>
            <p className="text-neutral-600">E-mail: suporte@sillviaa.com</p>
          </div>
          <div>
            <p className="font-semibold">Políticas</p>
            <ul className="mt-2 space-y-1 text-neutral-600">
              <li>Trocas e Devoluções</li>
              <li>Envio & Prazo</li>
              <li>Privacidade</li>
              <li>Termos de Uso</li>
            </ul>
          </div>
          <div>
            <p className="font-semibold">Pagamentos</p>
            <p className="text-neutral-600 mt-2">Cartão, Pix e Boleto (placeholder de integração).</p>
          </div>
        </div>
      </footer>

      {/* Carrinho lateral */}
      {openCart && (
        <div className="fixed inset-0 z-40">
          <div className="absolute inset-0 bg-black/40" onClick={()=>setOpenCart(false)} />
          <aside className="absolute right-0 top-0 h-full w-full sm:w-[420px] bg-white border-l p-5 flex flex-col">
            <div className="flex items-center justify-between mb-4">
              <h4 className="font-bold text-lg">Seu carrinho</h4>
              <button onClick={()=>setOpenCart(false)} className="px-3 py-1 rounded-lg border">Fechar</button>
            </div>
            <div className="flex-1 overflow-auto space-y-3">
              {cart.length===0 && <p className="text-neutral-600">Seu carrinho está vazio.</p>}
              {cart.map(item => (
                <div key={item.id} className="flex gap-3 items-center border rounded-xl p-2">
                  <img src={item.image} alt={item.name} className="w-16 h-16 object-cover rounded-lg"/>
                  <div className="flex-1">
                    <p className="font-medium leading-tight">{item.name}</p>
                    <p className="text-sm text-neutral-600">R$ {item.price.toFixed(2)}</p>
                    <div className="mt-1 flex items-center gap-2">
                      <button onClick={()=>dec(item.id)} className="px-2 rounded-lg border">-</button>
                      <span>{item.qty}</span>
                      <button onClick={()=>inc(item.id)} className="px-2 rounded-lg border">+</button>
                    </div>
                  </div>
                  <button onClick={()=>removeItem(item.id)} className="px-2 py-1 text-sm rounded-lg border">Remover</button>
                </div>
              ))}
            </div>
            <div className="border-t pt-3 space-y-2">
              <div className="flex items-center justify-between">
                <span>Subtotal</span>
                <span className="font-bold">R$ {subtotal.toFixed(2)}</span>
              </div>
              <button
                onClick={()=>setShowCheckout(true)}
                disabled={!cart.length}
                className="w-full px-4 py-3 rounded-2xl bg-black text-white disabled:opacity-40"
              >Finalizar compra</button>
            </div>
          </aside>
        </div>
      )}

      {/* Modal de checkout */}
      {showCheckout && (
        <div className="fixed inset-0 z-50 grid place-items-center">
          <div className="absolute inset-0 bg-black/40" onClick={()=>setShowCheckout(false)} />
          <div className="relative bg-white rounded-3xl p-6 w-[95vw] max-w-lg border shadow-xl">
            <h4 className="text-xl font-bold">Checkout (demo)</h4>
            <p className="text-neutral-600 mt-2">Este é um checkout de demonstração. Para vendas reais, integre um provedor de pagamento como <strong>Mercado Pago</strong>, <strong>Stripe</strong> ou <strong>PagSeguro</strong>. Você também pode conectar apps de dropshipping (AliExpress/DSers) pelo backend.</p>
            <a className="mt-4 inline-block px-4 py-2 rounded-xl border" href="#" onClick={(e)=>{e.preventDefault(); setShowCheckout(false);}}>Fechar</a>
          </div>
        </div>
      )}
    </div>
  );
}
