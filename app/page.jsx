import { motion } from "framer-motion"; import { Card, CardContent } from "@/components/ui/card"; import { Button } from "@/components/ui/button"; import { ShoppingCart, ShieldCheck, MessageCircle, Star, CheckCircle } from "lucide-react";

// CONFIGURAÇÕES OFICIAIS const WHATSAPP_LINK = "https://wa.me/5547997126208?text=Olá,%20vim%20pela%20BLACK%20BUXX%20STORE%20e%20quero%20comprar%20um%20produto."; const HERO_IMAGE = "/blackbuxx-hero.png"; // sua imagem inicial

// CATÁLOGO PRINCIPAL const catalog = [ { game: "Blox Fruits", desc: "O jogo mais vendido do Roblox", items: ["Frutas Permanentes (todas)", "Gamepasses", "Contas 100% Upadas"], }, { game: "Steal a Brainrots", desc: "Itens e vantagens exclusivas", items: ["Gamepasses", "Contas avançadas"], }, { game: "99 Noites na Floresta", desc: "Progressão completa e segura", items: ["Gamepasses", "Contas completas"], }, { game: "Volleyball Legends", desc: "Rank alto e vantagens competitivas", items: ["Gamepasses", "Contas rankeadas"], }, { game: "Grow a Garden", desc: "Evolução rápida", items: ["Itens raros", "Contas avançadas"], }, { game: "The Forge", desc: "Endgame liberado", items: ["Gamepasses", "Contas endgame"], }, ];

export default function BlackBuxxStore() { return ( <div className="min-h-screen bg-black text-white">

{/* HERO */}
  <div className="relative">
    <img src={HERO_IMAGE} className="w-full h-[70vh] object-cover opacity-70" />
    <div className="absolute inset-0 flex flex-col items-center justify-center text-center p-6">
      <motion.h1 initial={{opacity:0,y:-30}} animate={{opacity:1,y:0}} className="text-5xl font-extrabold mb-4">
        𝐁𝐋𝐀𝐂𝐊 𝐁𝐔𝐗𝐗 STORE『 』
      </motion.h1>
      <p className="text-gray-200 max-w-3xl text-lg">
        A loja de vendas Roblox mais profissional do Brasil • Fornecedor direto • Preço justo • Suporte humano
      </p>
      <Button asChild size="lg" className="mt-6 rounded-2xl text-lg">
        <a href={WHATSAPP_LINK}><MessageCircle/> Comprar agora</a>
      </Button>
    </div>
  </div>

  {/* PROVAS DE CONFIANÇA */}
  <div className="grid grid-cols-1 md:grid-cols-4 gap-4 p-6">
    <Card className="bg-zinc-900 border-zinc-800 rounded-2xl"><CardContent className="p-5 flex gap-2"><ShieldCheck/> Compra segura</CardContent></Card>
    <Card className="bg-zinc-900 border-zinc-800 rounded-2xl"><CardContent className="p-5 flex gap-2"><CheckCircle/> Fornecedor direto</CardContent></Card>
    <Card className="bg-zinc-900 border-zinc-800 rounded-2xl"><CardContent className="p-5 flex gap-2"><Star/> Preço equilibrado</CardContent></Card>
    <Card className="bg-zinc-900 border-zinc-800 rounded-2xl"><CardContent className="p-5 flex gap-2"><MessageCircle/> Suporte real</CardContent></Card>
  </div>

  {/* SOBRE */}
  <section className="p-6 text-center max-w-4xl mx-auto">
    <h2 className="text-3xl font-bold mb-4">Por que a BLACK BUXX STORE é diferente?</h2>
    <p className="text-gray-300">
      Nós não somos apenas mais uma loja. Trabalhamos com vendas diretas, atendimento humano e produtos selecionados para entregar a melhor experiência possível dentro do Roblox. Aqui você compra com segurança, clareza e suporte real antes e depois da compra.
    </p>
  </section>

  {/* CATÁLOGO */}
  <section className="p-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
    {catalog.map((c,i)=>(
      <motion.div key={i} initial={{opacity:0,scale:.9}} animate={{opacity:1,scale:1}} transition={{delay:i*0.1}}>
        <Card className="bg-zinc-900 border-zinc-800 rounded-2xl shadow-xl">
          <CardContent className="p-6">
            <h3 className="text-2xl font-semibold mb-1">{c.game}</h3>
            <p className="text-gray-400 mb-3">{c.desc}</p>
            <ul className="list-disc ml-5 text-gray-300 mb-4">
              {c.items.map((it,idx)=>(<li key={idx}>{it}</li>))}
            </ul>
            <Button asChild className="w-full rounded-2xl">
              <a href={WHATSAPP_LINK}><ShoppingCart/> Comprar</a>
            </Button>
          </CardContent>
        </Card>
      </motion.div>
    ))}
  </section>

  {/* AVISOS */}
  <section className="p-6 max-w-5xl mx-auto">
    <Card className="bg-zinc-900 border-zinc-800 rounded-2xl"><CardContent className="p-6 text-gray-400 text-sm">
      ⚠️ A BLACK BUXX STORE não é afiliada à Roblox Corporation. Todos os produtos são digitais. A entrega é combinada via WhatsApp após confirmação. Atendimento humano antes e depois da compra.
    </CardContent></Card>
  </section>

  {/* FOOTER */}
  <footer className="p-6 text-center text-gray-500 text-sm">
    © 2025 BLACK BUXX STORE『 』 • Loja independente • Suporte via WhatsApp
  </footer>

</div>

); }
