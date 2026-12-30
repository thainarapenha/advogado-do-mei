import { useEffect, useState } from "react";
import {
  ArrowRight,
  ArrowDown,
  BookOpen,
  Check,
  ChevronRight,
  FileSpreadsheet,
  Layers3,
  Mail,
  Menu,
  MessageCircle,
  Minus,
  Plus,
  Scale,
  ShieldCheck,
  ShoppingBag,
  Trash2,
  X,
} from "lucide-react";

import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogTitle,
} from "@/components/ui/dialog";

import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetTitle,
} from "@/components/ui/sheet";

import { ProductCover as Cover } from "@/components/landing/ProductCover";

import {
  addItem,
  cartTotal,
  currency,
  products,
  setQuantity,
  type CartItem,
  type Product,
} from "@/lib/shop";

import banner from "@/assets/jpg/docusign.jpg";
import office from "@/assets/jpg/office.jpg";
import suport from "@/assets/jpg/atendimento.jpg";
import advogado from "@/assets/jpg/advogado.jpg";

export function HomePage() {
  const [ready, setReady] = useState(false);
  const [cart, setCart] = useState<CartItem[]>([]);
  const [cartOpen, setCartOpen] = useState(false);
  const [checkout, setCheckout] = useState(false);
  const [auth, setAuth] = useState<"login" | "register" | null>(null);
  const [details, setDetails] = useState<Product | null>(null);
  const [info, setInfo] = useState<string | null>(null);
  const [menu, setMenu] = useState(false);
  const [authNotice, setAuthNotice] = useState(false);
  useEffect(() => setReady(true), []);
  const count = cart.reduce((n, i) => n + i.quantity, 0);
  function add(product: Product) {
    setCart((c) => addItem(c, product.id));
    setDetails(null);
    setCheckout(false);
    setCartOpen(true);
  }
  const nav = (
    <>
      <a href="#inicio" onClick={() => setMenu(false)}>
        Início
      </a>
      <a href="#materiais" onClick={() => setMenu(false)}>
        Materiais
      </a>
      <a href="#consultoria" onClick={() => setMenu(false)}>
        Consultoria
      </a>
      <a href="#sobre" onClick={() => setMenu(false)}>
        Sobre
      </a>
    </>
  );
  function openAuth(mode: "login" | "register") {
    setAuthNotice(false);
    setAuth(mode);
  }
  return (
    <>
      <header className="site-header">
        <div className="header-inner">
          <a className="wordmark" href="#inicio">
            <Scale size={24} />
            <span>
              ADVOGADO DO MEI<small>CONHECIMENTO & CONSULTORIA</small>
            </span>
          </a>
          <nav className="desktop-nav" aria-label="Navegação principal">
            {nav}
          </nav>
          <div className="header-actions">
            <button className="login-button" onClick={() => openAuth("login")}>
              Login
            </button>
            <button
              className="register-button"
              onClick={() => openAuth("register")}
            >
              Cadastro
            </button>
            <button
              className="cart-button"
              aria-label={`Carrinho (${count} itens)`}
              onClick={() => {
                setCheckout(false);
                setCartOpen(true);
              }}
              disabled={!ready}
            >
              <ShoppingBag size={19} />
              <span>{count}</span>
            </button>
            <button
              className="mobile-toggle"
              aria-label={menu ? "Fechar menu" : "Abrir menu"}
              onClick={() => setMenu(!menu)}
            >
              {menu ? <X /> : <Menu />}
            </button>
          </div>
        </div>
        {menu && (
          <nav className="mobile-nav" aria-label="Navegação móvel">
            {nav}
          </nav>
        )}
      </header>
      <main>
        <section id="inicio" className="hero">
          <div className="hero-photo">
            <img
              // src={"../assets/jpg/office.jpg"}
              // src={professionalImage}
              src={banner}
              alt="Profissional em um escritório, fotografia ilustrativa"
              fetchPriority="high"
            />
          </div>
          <div className="hero-content">
            <span className="eyebrow">ADVOGADO DO MEI</span>
            <h1>
              Conhecimento jurídico estratégico
              <br className="desktop-break" /> para tomar decisões
              <br className="desktop-break" /> <em>com segurança.</em>
            </h1>
            <p>
              Tenha acesso a materiais práticos, ferramentas profissionais e
              orientação
              <br className="desktop-break" /> especializada para simplificar
              sua rotina jurídica.
            </p>
            <a className="gold-button" href="#materiais">
              CONHECER MATERIAIS <ArrowRight size={15} />
            </a>
            <div className="hero-reassurance">
              <ShieldCheck size={14} />
              <span>Conhecimento prático. Orientação responsável.</span>
            </div>
            <a
              className="scroll-cue"
              href="#solucoes"
              aria-label="Conhecer as soluções"
            >
              <ArrowDown size={17} />
            </a>
          </div>
        </section>
        <section id="solucoes" className="solutions section-wrap">
          <div className="section-heading">
            <span className="eyebrow">SIMPLES, PRÁTICO E ESTRATÉGICO</span>
            <h2>Soluções para a sua rotina.</h2>
          </div>
          <div className="solutions-grid">
            {[
              {
                icon: BookOpen,
                title: "Materiais jurídicos práticos",
                text: "Conteúdos claros e aplicáveis para transformar conhecimento em ação.",
              },
              {
                icon: FileSpreadsheet,
                title: "Organização e produtividade",
                text: "Ferramentas para simplificar processos e ganhar tempo no dia a dia.",
              },
              {
                icon: MessageCircle,
                title: "Consultoria especializada",
                text: "Orientação profissional para encontrar caminhos com mais segurança.",
              },
            ].map(({ icon: Icon, title, text }, i) => (
              <article className="solution-card" key={title}>
                <span className="icon-tile">
                  <Icon size={18} />
                </span>
                <span className="card-index">0{i + 1}</span>
                <h3>{title}</h3>
                <p>{text}</p>
              </article>
            ))}
          </div>
        </section>
        <section id="materiais" className="materials light-section">
          <div className="section-wrap">
            <div className="section-heading">
              <span className="eyebrow">MATERIAIS DIGITAIS</span>
              <h2>
                Conhecimento que se transforma
                <br />
                em resultados.
              </h2>
              <p>Recursos pensados para acompanhar você na prática.</p>
            </div>
            <div className="products-grid">
              {products.map((product) => (
                <article className="product-card" key={product.id}>
                  <Cover product={product} />
                  <div className="product-body">
                    <span className="product-category">{product.category}</span>
                    <h3>{product.name}</h3>
                    <p>{product.description}</p>
                    <div className="price-row">
                      <strong>{currency(product.price)}</strong>
                      {product.originalPrice && (
                        <del>{currency(product.originalPrice)}</del>
                      )}
                    </div>
                    <span className="demo-price">Valor demonstrativo</span>
                    <button
                      className="dark-button"
                      onClick={() => add(product)}
                    >
                      ADICIONAR AO CARRINHO <Plus size={14} />
                    </button>
                    <button
                      className="details-button"
                      onClick={() => setDetails(product)}
                    >
                      VER DETALHES <ChevronRight size={13} />
                    </button>
                  </div>
                </article>
              ))}
            </div>
            <p className="catalog-note">
              Produtos e valores ilustrativos. O catálogo definitivo será
              disponibilizado pelo profissional.
            </p>
          </div>
        </section>
        <section id="consultoria" className="consulting section-wrap">
          <div className="editorial-photo">
            <img
              src={office}
              alt="Detalhe de materiais jurídicos em um escritório"
              loading="lazy"
            />
            <span className="photo-caption">
              ESTRATÉGIA COMEÇA COM UMA BOA ORIENTAÇÃO.
            </span>
          </div>
          <div className="editorial-copy">
            <span className="eyebrow">CONSULTORIA JURÍDICA</span>
            <h2>
              Orientação especializada
              <br />
              para decisões <em>mais seguras.</em>
            </h2>
            <p>
              Conte com atendimento profissional e direcionado para compreender
              suas necessidades, esclarecer dúvidas e encontrar caminhos
              jurídicos adequados ao seu contexto.
            </p>
            <div className="service-detail">
              <h3>Consultoria jurídica individual</h3>
              <p>
                Uma conversa focada nas suas necessidades, com análise do
                contexto e direcionamento profissional.
              </p>
              <div>
                <span>Atendimento on-line</span>
                <span>Valor sob orçamento</span>
              </div>
            </div>
            <button
              className="gold-button"
              onClick={() => setInfo("Consultoria jurídica")}
            >
              CONTRATAR CONSULTORIA <ArrowRight size={15} />
            </button>
          </div>
        </section>
        <section className="benefits section-wrap">
          <div className="section-heading">
            <span className="eyebrow">CONHECIMENTO COM PROPÓSITO</span>
            <h2>
              Mais clareza. Mais organização.
              <br />
              Mais confiança para seguir.
            </h2>
          </div>
          <div className="benefits-grid">
            {[
              {
                title: "Conteúdo desenvolvido por especialista",
                text: "Uma abordagem profissional, com foco na qualidade e na clareza da informação.",
              },
              {
                title: "Materiais objetivos e aplicáveis",
                text: "Menos complexidade. Mais recursos para apoiar os desafios da sua rotina.",
              },
              {
                title: "Economia de tempo e organização",
                text: "Informações reunidas e ferramentas práticas para você se concentrar no que importa.",
              },
              {
                title: "Orientação profissional e estratégica",
                text: "Um olhar atento ao seu contexto, para apoiar decisões conscientes.",
              },
            ].map((b, i) => (
              <article key={b.title}>
                <span className="benefit-number">0{i + 1}</span>
                <h3>{b.title}</h3>
                <p>{b.text}</p>
              </article>
            ))}
          </div>
        </section>
        <section className="support section-wrap">
          <div className="support-banner">
            <div>
              <span className="eyebrow">SUPORTE DE VERDADE</span>
              <h2>
                Seu conhecimento não precisa
                <br />
                caminhar sozinho.
              </h2>
              <p>
                Conte com suporte para esclarecer dúvidas sobre
                <br className="desktop-break" /> os materiais e sua experiência
                de compra.
              </p>
              <button
                className="support-link"
                onClick={() => setInfo("Atendimento pelo WhatsApp")}
              >
                <MessageCircle size={17} /> FALE COM O SUPORTE{" "}
                <ArrowRight size={15} />
              </button>
            </div>
            <img
              src={suport}
              alt="Profissional disponível para atendimento, imagem ilustrativa"
              loading="lazy"
            />
          </div>
        </section>
        <section className="offer section-wrap">
          <div className="offer-copy">
            <span className="eyebrow">SEU PRÓXIMO PASSO</span>
            <h2>
              Tudo o que você precisa.
              <br />
              <em>Em um só combo.</em>
            </h2>
            <p>
              Conhecimento e ferramentas que se complementam para uma rotina
              mais organizada e estratégica.
            </p>
            <ul>
              <li>
                <Check /> Guia de prática jurídica em PDF
              </li>
              <li>
                <Check /> Planilhas de organização e gestão
              </li>
              <li>
                <Check /> Materiais complementares
              </li>
              <li>
                <Check /> Suporte sobre os materiais
              </li>
            </ul>
          </div>
          <div className="offer-card">
            <span className="offer-tag">COMBO ESSENCIAL</span>
            <Layers3 size={30} />
            <p>Um investimento em conhecimento.</p>
            <del>De R$ 129,80 por</del>
            <strong>
              R$ 109<span>,90</span>
            </strong>
            <span className="offer-payment">Valor demonstrativo à vista</span>
            <div className="offer-divider" />
            <button
              className="gold-button"
              onClick={() => {
                const p = products.find((p) => p.id === "combo");
                if (p) add(p);
              }}
            >
              GARANTIR MEU ACESSO <ArrowRight size={14} />
            </button>
            <small>Condições de pagamento a definir.</small>
          </div>
        </section>
        <section id="sobre" className="about section-wrap">
          <div className="about-photo">
            <img
              src={advogado}
              alt="Retrato profissional ilustrativo"
              loading="lazy"
            />
            <span>CONHECIMENTO. ÉTICA. COMPROMISSO.</span>
          </div>
          <div className="editorial-copy">
            <span className="eyebrow">SOBRE O PROFISSIONAL</span>
            <h2>
              Conheça o profissional
              <br />
              por trás dos conteúdos.
            </h2>
            <p>
              Acreditamos que o conhecimento jurídico deve ser claro, acessível
              e conectado à realidade de quem precisa dele.
            </p>
            <p>
              Este espaço reúne materiais e orientação para aproximar a
              informação da prática, com atenção às necessidades de cada pessoa
              e compromisso com uma atuação responsável.
            </p>
            <span className="about-note">
              Apresentação demonstrativa. Nome, trajetória e identificação
              profissional serão informados em breve.
            </span>
            <div className="signature">Advogado do MEI</div>
          </div>
        </section>
        <section className="contact section-wrap">
          <div>
            <h2>Alguma dúvida?</h2>
            <p>Estamos aqui para ajudar você a dar o próximo passo.</p>
          </div>
          <button onClick={() => setInfo("Atendimento pelo WhatsApp")}>
            <MessageCircle />
            <span>
              Atendimento via WhatsApp
              <small>00000000000 · Número provisório</small>
            </span>
            <ArrowRight size={16} />
          </button>
          <button onClick={() => setInfo("Atendimento por e-mail")}>
            <Mail />
            <span>
              Atendimento por e-mail
              <small>Tire suas dúvidas com tranquilidade</small>
            </span>
            <ArrowRight size={16} />
          </button>
        </section>
      </main>
      <footer>
        <div className="footer-top section-wrap">
          <a className="wordmark" href="#inicio">
            <Scale size={22} />
            <span>
              ADVOGADO DO MEI<small>CONHECIMENTO & CONSULTORIA</small>
            </span>
          </a>
          <nav aria-label="Navegação do rodapé">{nav}</nav>
          <button onClick={() => setInfo("Instagram")}>Instagram ↗</button>
        </div>
        <div className="footer-bottom section-wrap">
          <p>
            © {new Date().getFullYear()} Advogado do MEI. Todos os
            direitos reservados.
          </p>
          <div>
            <button onClick={() => setInfo("Política de privacidade")}>
              Política de privacidade
            </button>
            <button onClick={() => setInfo("Termos de uso")}>
              Termos de uso
            </button>
          </div>
        </div>
        <p className="institutional-note">
          Página demonstrativa. Identificação profissional e contatos a
          confirmar. Conteúdo informativo, não substitui orientação jurídica
          individual.
        </p>
      </footer>
      <Sheet open={cartOpen} onOpenChange={setCartOpen}>
        <SheetContent className="cart-panel">
          <SheetTitle>
            {checkout ? "Resumo da compra" : "Seu carrinho"}
          </SheetTitle>
          <SheetDescription>
            {checkout
              ? "Confira seus materiais e os dados de identificação."
              : `${count} ${count === 1 ? "item selecionado" : "itens selecionados"}`}
          </SheetDescription>
          {cart.length === 0 ? (
            <div className="empty-cart">
              <ShoppingBag size={46} />
              <h3>Seu carrinho está vazio</h3>
              <p>Explore os materiais e encontre seu próximo passo.</p>
              <button
                className="gold-button"
                onClick={() => setCartOpen(false)}
              >
                CONHECER MATERIAIS
              </button>
            </div>
          ) : (
            <>
              <div className="cart-items">
                {cart.map((item) => {
                  const p = products.find((p) => p.id === item.id);
                  if (!p) return null;
                  return (
                    <article className="cart-item" key={item.id}>
                      <Cover product={p} small />
                      <div>
                        <h3>{p.name}</h3>
                        <p>{currency(p.price)}</p>
                        <div className="quantity-controls">
                          <button
                            aria-label={`Diminuir quantidade de ${p.name}`}
                            onClick={() =>
                              setCart((c) =>
                                setQuantity(c, p.id, item.quantity - 1),
                              )
                            }
                          >
                            <Minus size={13} />
                          </button>
                          <span>{item.quantity}</span>
                          <button
                            aria-label={`Aumentar quantidade de ${p.name}`}
                            onClick={() =>
                              setCart((c) =>
                                setQuantity(c, p.id, item.quantity + 1),
                              )
                            }
                          >
                            <Plus size={13} />
                          </button>
                          <button
                            className="remove-item"
                            aria-label={`Remover ${p.name}`}
                            onClick={() =>
                              setCart((c) => setQuantity(c, p.id, 0))
                            }
                          >
                            <Trash2 size={14} />
                          </button>
                        </div>
                      </div>
                      <strong>{currency(p.price * item.quantity)}</strong>
                    </article>
                  );
                })}
              </div>
              <div className="cart-summary">
                <div>
                  <span>Subtotal</span>
                  <span>{currency(cartTotal(cart))}</span>
                </div>
                <div>
                  <span>Entrega digital</span>
                  <span>Sem frete</span>
                </div>
                <div className="cart-total">
                  <strong>Total</strong>
                  <strong>{currency(cartTotal(cart))}</strong>
                </div>
              </div>
              {checkout ? (
                <div className="checkout-fields">
                  <label>
                    Nome completo
                    <input autoComplete="name" placeholder="Seu nome" />
                  </label>
                  <label>
                    E-mail
                    <input
                      type="email"
                      autoComplete="email"
                      placeholder="seu@email.com"
                    />
                  </label>
                  <div className="integration-notice">
                    <ShieldCheck size={20} />
                    <p>
                      O pagamento ainda não está disponível. Nenhuma compra será
                      realizada e seus dados não serão enviados.
                    </p>
                  </div>
                  <button className="gold-button" disabled>
                    PAGAMENTO EM BREVE
                  </button>
                  <button
                    className="details-button"
                    onClick={() => setCheckout(false)}
                  >
                    VOLTAR AO CARRINHO
                  </button>
                </div>
              ) : (
                <>
                  <button
                    className="gold-button"
                    onClick={() => setCheckout(true)}
                  >
                    CONTINUAR PARA O RESUMO <ArrowRight size={14} />
                  </button>
                  <button
                    className="details-button"
                    onClick={() => setCartOpen(false)}
                  >
                    CONTINUAR EXPLORANDO
                  </button>
                  <p className="cart-disclaimer">
                    Valores demonstrativos. Carrinho mantido apenas durante esta
                    visita.
                  </p>
                </>
              )}
            </>
          )}
        </SheetContent>
      </Sheet>
      <Dialog
        open={details !== null}
        onOpenChange={(open) => !open && setDetails(null)}
      >
        <DialogContent className="shop-dialog">
          {details && (
            <>
              <DialogTitle>{details.name}</DialogTitle>
              <DialogDescription>
                {details.category} · {details.format}
              </DialogDescription>
              <Cover product={details} />
              <p>{details.description}</p>
              <p className="detail-note">
                Material demonstrativo. Conteúdo final e condições de acesso
                serão confirmados antes da disponibilização para compra.
              </p>
              <strong className="detail-price">
                {currency(details.price)}
              </strong>
              <small>Valor demonstrativo</small>
              <button className="gold-button" onClick={() => add(details)}>
                ADICIONAR AO CARRINHO <Plus size={15} />
              </button>
            </>
          )}
        </DialogContent>
      </Dialog>
      <Dialog
        open={auth !== null}
        onOpenChange={(open) => !open && setAuth(null)}
      >
        <DialogContent className="shop-dialog">
          <span className="eyebrow">ADVOGADO DO MEI</span>
          <DialogTitle>
            {auth === "register" ? "Crie sua conta" : "Bem-vindo de volta"}
          </DialogTitle>
          <DialogDescription>
            {auth === "register"
              ? "Seus materiais e conhecimento em um só lugar."
              : "Acesse sua conta para acompanhar seus materiais."}
          </DialogDescription>
          <form
            className="auth-form"
            onSubmit={(e) => {
              e.preventDefault();
              setAuthNotice(true);
            }}
          >
            {auth === "register" && (
              <label>
                Nome completo
                <input required autoComplete="name" placeholder="Seu nome" />
              </label>
            )}
            <label>
              E-mail
              <input
                required
                type="email"
                autoComplete="email"
                placeholder="seu@email.com"
              />
            </label>
            <label>
              Senha
              <input
                required
                type="password"
                minLength={8}
                autoComplete={
                  auth === "register" ? "new-password" : "current-password"
                }
                placeholder="Mínimo de 8 caracteres"
              />
            </label>
            <button className="gold-button" type="submit">
              {auth === "register" ? "CRIAR CONTA" : "ENTRAR"}{" "}
              <ArrowRight size={15} />
            </button>
          </form>
          {authNotice && (
            <p role="status" className="integration-notice">
              A autenticação ainda não está conectada. Nenhuma conta foi criada
              e nenhum dado foi enviado.
            </p>
          )}
          <p className="auth-switch">
            {auth === "register"
              ? "Já tem uma conta?"
              : "Ainda não tem uma conta?"}{" "}
            <button
              onClick={() =>
                openAuth(auth === "register" ? "login" : "register")
              }
            >
              {auth === "register" ? "Faça login" : "Cadastre-se"}
            </button>
          </p>
          <small className="demo-price">
            Tela demonstrativa. Acesso disponível após a integração.
          </small>
        </DialogContent>
      </Dialog>
      <Dialog
        open={info !== null}
        onOpenChange={(open) => !open && setInfo(null)}
      >
        <DialogContent className="shop-dialog">
          <DialogTitle>{info}</DialogTitle>
          <DialogDescription>
            {info === "Política de privacidade" || info === "Termos de uso"
              ? "Documento em preparação."
              : "Canal em preparação."}
          </DialogDescription>
          {(info === "Atendimento pelo WhatsApp" ||
            info === "Consultoria jurídica") && (
            <p>
              WhatsApp: <strong>00000000000</strong>
              <br />
              Número provisório, ainda não disponível para atendimento.
            </p>
          )}
          <p>
            {info === "Política de privacidade" || info === "Termos de uso"
              ? "O documento definitivo será disponibilizado pelo responsável antes da abertura da loja. Esta demonstração não realiza pagamentos, autenticação ou envio de dados de formulários."
              : "Os contatos oficiais e as condições de atendimento serão disponibilizados pelo profissional. Nenhuma solicitação foi enviada."}
          </p>
          <button className="gold-button" onClick={() => setInfo(null)}>
            ENTENDI
          </button>
        </DialogContent>
      </Dialog>
    </>
  );
}
