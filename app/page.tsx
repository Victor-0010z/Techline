"use client"

import type React from "react"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import {
  Code2,
  Cloud,
  Shield,
  Zap,
  Users,
  TrendingUp,
  CheckCircle2,
  ArrowRight,
  Menu,
  X,
  MessageCircle,
  Rocket,
  Target,
  Award,
} from "lucide-react"
import Image from "next/image"

export default function TechLinePage() {
  const [isScrolled, setIsScrolled] = useState(false)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [activeService, setActiveService] = useState(0)
  const [selectedService, setSelectedService] = useState<number | null>(null)
  const [selectedCase, setSelectedCase] = useState<number | null>(null)

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50)
    }
    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveService((prev) => (prev + 1) % 6)
    }, 3000)
    return () => clearInterval(interval)
  }, [])

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault()
    setMobileMenuOpen(false)
    const element = document.querySelector(href)
    if (element) {
      element.scrollIntoView({ behavior: "smooth", block: "start" })
    }
  }

  const handleWhatsAppClick = () => {
    window.open("https://wa.me/5511921303448?text=Olá! Gostaria de agendar uma consultoria com a TechLine.", "_blank")
  }

  const services = [
    {
      icon: <Code2 className="w-8 h-8" />,
      title: "Desenvolvimento de Software",
      description: "Soluções personalizadas com as tecnologias mais modernas do mercado",
      details: {
        fullDescription:
          "Desenvolvemos soluções de software sob medida para atender às necessidades específicas do seu negócio. Nossa equipe trabalha com as tecnologias mais modernas e metodologias ágeis para garantir entregas rápidas e de alta qualidade.",
        benefits: [
          "Aplicações web e mobile responsivas",
          "Arquitetura escalável e moderna",
          "Integração com sistemas legados",
          "Testes automatizados e CI/CD",
          "Documentação completa",
        ],
        technologies: ["React", "Next.js", "Node.js", "TypeScript", "Python", "Java"],
      },
    },
    {
      icon: <Cloud className="w-8 h-8" />,
      title: "Cloud Computing",
      description: "Migração e gestão de infraestrutura em nuvem AWS, Azure e GCP",
      details: {
        fullDescription:
          "Ajudamos sua empresa a migrar para a nuvem de forma segura e eficiente, otimizando custos e aumentando a disponibilidade dos seus sistemas. Oferecemos suporte completo em AWS, Azure e Google Cloud Platform.",
        benefits: [
          "Redução de custos operacionais",
          "Alta disponibilidade e escalabilidade",
          "Backup e disaster recovery",
          "Monitoramento 24/7",
          "Otimização de recursos",
        ],
        technologies: ["AWS", "Azure", "Google Cloud", "Kubernetes", "Docker", "Terraform"],
      },
    },
    {
      icon: <Shield className="w-8 h-8" />,
      title: "Segurança da Informação",
      description: "Proteção completa dos seus dados e sistemas críticos",
      details: {
        fullDescription:
          "Implementamos as melhores práticas de segurança para proteger seus dados e sistemas contra ameaças cibernéticas. Nossa abordagem inclui análise de vulnerabilidades, implementação de controles de segurança e treinamento de equipes.",
        benefits: [
          "Análise de vulnerabilidades",
          "Implementação de políticas de segurança",
          "Conformidade com LGPD e ISO 27001",
          "Monitoramento de ameaças",
          "Treinamento de conscientização",
        ],
        technologies: ["Firewall", "IDS/IPS", "SIEM", "Penetration Testing", "Encryption", "Zero Trust"],
      },
    },
    {
      icon: <Zap className="w-8 h-8" />,
      title: "Automação de Processos",
      description: "Otimize operações e reduza custos com automação inteligente",
      details: {
        fullDescription:
          "Automatizamos processos repetitivos e manuais, liberando sua equipe para focar em atividades estratégicas. Utilizamos RPA, IA e integração de sistemas para criar fluxos de trabalho eficientes.",
        benefits: [
          "Redução de erros humanos",
          "Aumento de produtividade",
          "Economia de tempo e recursos",
          "Processos padronizados",
          "Relatórios automatizados",
        ],
        technologies: ["UiPath", "Power Automate", "Python", "APIs", "Zapier", "n8n"],
      },
    },
    {
      icon: <Users className="w-8 h-8" />,
      title: "Consultoria Estratégica",
      description: "Planejamento e execução de transformação digital",
      details: {
        fullDescription:
          "Auxiliamos sua empresa na jornada de transformação digital, desde o planejamento estratégico até a execução. Nossa consultoria identifica oportunidades de melhoria e define o roadmap tecnológico ideal para seu negócio.",
        benefits: [
          "Diagnóstico completo de TI",
          "Roadmap de transformação digital",
          "Gestão de mudanças",
          "Otimização de processos",
          "Alinhamento com objetivos de negócio",
        ],
        technologies: ["Metodologias Ágeis", "ITIL", "COBIT", "Design Thinking", "Lean", "Six Sigma"],
      },
    },
    {
      icon: <TrendingUp className="w-8 h-8" />,
      title: "Analytics & BI",
      description: "Inteligência de dados para decisões estratégicas",
      details: {
        fullDescription:
          "Transformamos seus dados em insights acionáveis através de dashboards interativos e análises avançadas. Implementamos soluções de Business Intelligence que facilitam a tomada de decisões baseadas em dados.",
        benefits: [
          "Dashboards interativos e personalizados",
          "Análise preditiva com IA",
          "Integração de múltiplas fontes de dados",
          "Relatórios automatizados",
          "Data warehouse e data lake",
        ],
        technologies: ["Power BI", "Tableau", "Python", "SQL", "Apache Spark", "Machine Learning"],
      },
    },
  ]

  const cases = [
    {
      company: "Empresa Financeira",
      title: "Migração para Cloud",
      result: "60% de redução de custos",
      description: "Migração completa de infraestrutura on-premise para AWS com alta disponibilidade",
      details: {
        challenge:
          "A empresa enfrentava altos custos com infraestrutura on-premise e dificuldades para escalar durante picos de demanda.",
        solution:
          "Realizamos a migração completa para AWS, implementando arquitetura serverless, auto-scaling e otimização de recursos.",
        results: [
          "60% de redução nos custos de infraestrutura",
          "99.99% de disponibilidade",
          "Escalabilidade automática",
          "Redução de 70% no tempo de deploy",
        ],
        duration: "6 meses",
        team: "8 profissionais",
      },
    },
    {
      company: "E-commerce Nacional",
      title: "Plataforma de Vendas",
      result: "300% aumento em conversões",
      description: "Desenvolvimento de plataforma escalável com integração de pagamentos e logística",
      details: {
        challenge:
          "Plataforma antiga não suportava o crescimento do negócio, com problemas de performance e experiência do usuário.",
        solution:
          "Desenvolvemos uma nova plataforma moderna com Next.js, implementando checkout otimizado, recomendações personalizadas e integração completa com sistemas de pagamento e logística.",
        results: [
          "300% de aumento nas conversões",
          "Tempo de carregamento reduzido em 80%",
          "Taxa de abandono de carrinho reduzida em 45%",
          "Suporte para 100k usuários simultâneos",
        ],
        duration: "8 meses",
        team: "12 profissionais",
      },
    },
    {
      company: "Indústria Automotiva",
      title: "Automação de Processos",
      result: "80% redução de tempo",
      description: "Implementação de RPA e IA para otimização de processos operacionais",
      details: {
        challenge:
          "Processos manuais e repetitivos consumiam muito tempo da equipe, gerando erros e atrasos na operação.",
        solution:
          "Implementamos RPA para automatizar processos de entrada de dados, geração de relatórios e integração entre sistemas, além de IA para classificação automática de documentos.",
        results: [
          "80% de redução no tempo de processamento",
          "95% de redução em erros operacionais",
          "ROI alcançado em 4 meses",
          "Equipe realocada para atividades estratégicas",
        ],
        duration: "5 meses",
        team: "6 profissionais",
      },
    },
  ]

  const stats = [
    { value: "500+", label: "Projetos Entregues" },
    { value: "98%", label: "Satisfação" },
    { value: "15+", label: "Anos de Experiência" },
    { value: "200+", label: "Clientes Ativos" },
  ]

  return (
    <div className="min-h-screen bg-background dark">
      {/* Navigation */}
      <nav
        className={`fixed top-0 w-full z-50 transition-all duration-300 ${
          isScrolled ? "bg-background/95 backdrop-blur-lg border-b border-border" : "bg-transparent"
        }`}
      >
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Image
              src="/logo-techline.png"
              alt="TechLine Logo"
              width={340}       // antes 260
              height={100}      // antes 80
              className="h-20 w-auto"  // antes h-16
              priority
            />

            </div>

            {/* Desktop Menu */}
            <div className="hidden md:flex items-center gap-8">
              <a
                href="#services"
                onClick={(e) => handleNavClick(e, "#services")}
                className="text-muted-foreground hover:text-foreground transition-colors"
              >
                Serviços
              </a>
              <a
                href="#about"
                onClick={(e) => handleNavClick(e, "#about")}
                className="text-muted-foreground hover:text-foreground transition-colors"
              >
                Sobre
              </a>
              <a
                href="#cases"
                onClick={(e) => handleNavClick(e, "#cases")}
                className="text-muted-foreground hover:text-foreground transition-colors"
              >
                Cases
              </a>
              <a
                href="#contact"
                onClick={(e) => handleNavClick(e, "#contact")}
                className="text-muted-foreground hover:text-foreground transition-colors"
              >
                Contato
              </a>
              <Button
                onClick={(e) => handleNavClick(e as any, "#contact")}
                className="bg-primary hover:bg-primary/90 text-primary-foreground"
              >
                Fale Conosco
              </Button>
            </div>

            {/* Mobile Menu Button */}
            <button className="md:hidden text-foreground" onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>

          {/* Mobile Menu */}
          {mobileMenuOpen && (
            <div className="md:hidden mt-4 pb-4 flex flex-col gap-4 animate-slide-up bg-background/95 backdrop-blur-lg rounded-lg p-4 border border-border animate-slide-up">
              <a
                href="#services"
                onClick={(e) => handleNavClick(e, "#services")}
                className="text-muted-foreground hover:text-foreground transition-colors"
              >
                Serviços
              </a>
              <a
                href="#about"
                onClick={(e) => handleNavClick(e, "#about")}
                className="text-muted-foreground hover:text-foreground transition-colors"
              >
                Sobre
              </a>
              <a
                href="#cases"
                onClick={(e) => handleNavClick(e, "#cases")}
                className="text-muted-foreground hover:text-foreground transition-colors"
              >
                Cases
              </a>
              <a
                href="#contact"
                onClick={(e) => handleNavClick(e, "#contact")}
                className="text-muted-foreground hover:text-foreground transition-colors"
              >
                Contato
              </a>
              <Button
                onClick={(e) => handleNavClick(e as any, "#contact")}
                className="bg-primary hover:bg-primary/90 text-primary-foreground w-full"
              >
                Fale Conosco
              </Button>
            </div>
          )}
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative pt-32 pb-20 px-4 overflow-hidden">
        {/* Animated Background Elements */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-20 left-10 w-72 h-72 bg-primary/20 rounded-full blur-3xl animate-pulse-glow" />
          <div
            className="absolute bottom-20 right-10 w-96 h-96 bg-accent/20 rounded-full blur-3xl animate-pulse-glow"
            style={{ animationDelay: "1.5s" }}
          />
        </div>

        <div className="container mx-auto relative z-10">
          <div className="max-w-4xl mx-auto text-center">
            <div className="inline-block mb-6 px-4 py-2 bg-primary/10 border border-primary/20 rounded-full text-sm text-primary animate-slide-up">
              ✨ Transformação Digital que Impulsiona Resultados
            </div>

            <h1
              className="text-5xl md:text-7xl font-bold mb-6 text-foreground animate-slide-up text-balance"
              style={{ animationDelay: "0.1s" }}
            >
              Tecnologia que <span className="text-primary">Transforma</span> Negócios
            </h1>

            <p
              className="text-xl text-muted-foreground mb-8 animate-slide-up leading-relaxed"
              style={{ animationDelay: "0.2s" }}
            >
              Consultoria especializada em TI para empresas que buscam inovação, eficiência e crescimento sustentável
              através da tecnologia
            </p>

            <div
              className="flex flex-col sm:flex-row gap-4 justify-center animate-slide-up"
              style={{ animationDelay: "0.3s" }}
            >
              <Button
                size="lg"
                className="bg-primary hover:bg-primary/90 text-primary-foreground text-lg px-8"
                onClick={handleWhatsAppClick}
              >
                Agendar Consultoria
                <ArrowRight className="ml-2 w-5 h-5" />
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="text-lg px-8 border-border hover:bg-muted bg-transparent"
                onClick={(e) => handleNavClick(e as any, "#cases")}
              >
                Ver Nossos Cases
              </Button>
            </div>

            {/* Stats */}
            <div
              className="grid grid-cols-2 md:grid-cols-4 gap-8 mt-20 animate-slide-up"
              style={{ animationDelay: "0.4s" }}
            >
              {stats.map((stat, index) => (
                <div key={index} className="text-center">
                  <div className="text-4xl font-bold text-primary mb-2">{stat.value}</div>
                  <div className="text-sm text-muted-foreground">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-20 px-4 bg-muted/30 animate-slide-up">
        <div className="container mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4 text-foreground text-balance">
              Soluções Completas em TI
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed">
              Oferecemos serviços especializados para cada etapa da sua jornada digital
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.map((service, index) => (
              <Card
                key={index}
                className={`p-6 bg-card border-border hover:border-primary/50 transition-all duration-300 cursor-pointer group ${
                  activeService === index ? "border-primary shadow-lg shadow-primary/20 scale-105" : ""
                }`}
                onMouseEnter={() => setActiveService(index)}
                onClick={() => setSelectedService(index)}
              >
                <div className="w-16 h-16 bg-primary/10 rounded-lg flex items-center justify-center mb-4 text-primary group-hover:bg-primary group-hover:text-primary-foreground transition-all duration-300">
                  {service.icon}
                </div>
                <h3 className="text-xl font-semibold mb-3 text-card-foreground">{service.title}</h3>
                <p className="text-muted-foreground leading-relaxed">{service.description}</p>
                <div className="mt-4 flex items-center text-primary group-hover:translate-x-2 transition-transform duration-300">
                  <span className="text-sm font-medium">Saiba mais</span>
                  <ArrowRight className="ml-2 w-4 h-4" />
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us Section */}
      <section id="about" className="py-20 px-4">
        <div className="container mx-auto ">
          <div className="grid lg:grid-cols-2 gap-12 items-center ">
            <div>
              <h2 className="text-4xl md:text-5xl font-bold mb-6 text-foreground text-balance animate-slide-up">
                Por que escolher a TechLine?
              </h2>
              <p className="text-lg text-muted-foreground mb-8 leading-relaxed animate-slide-up">
                Somos mais que uma consultoria de TI. Somos parceiros estratégicos comprometidos com o sucesso dos
                nossos clientes.
              </p>

              <div className="space-y-4 animate-slide-up">
                {[
                  "Equipe altamente qualificada e certificada",
                  "Metodologias ágeis e comprovadas",
                  "Suporte 24/7 para operações críticas",
                  "Foco em ROI e resultados mensuráveis",
                  "Tecnologias de ponta e inovação constante",
                ].map((item, index) => (
                  <div key={index} className="flex items-start gap-3 group">
                    <CheckCircle2 className="w-6 h-6 text-primary flex-shrink-0 mt-1 group-hover:scale-110 transition-transform" />
                    <span className="text-foreground">{item}</span>
                  </div>
                ))}
              </div>

              <Button
                size="lg"
                className="mt-8 bg-primary hover:bg-primary/90 text-primary-foreground animate-slide-up"
                onClick={(e) => handleNavClick(e as any, "#contact")}
              >
                Conheça Nossa Equipe
              </Button>
            </div>

            <div className="relative">
              <div className="relative z-10 bg-card border border-border rounded-2xl p-8 shadow-xl">
                <div className="space-y-6">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center">
                      <Shield className="w-6 h-6 text-primary" />
                    </div>
                    <div>
                      <div className="font-semibold text-card-foreground">Segurança Garantida</div>
                      <div className="text-sm text-muted-foreground">ISO 27001 Certificado</div>
                    </div>
                  </div>

                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center">
                      <Zap className="w-6 h-6 text-primary" />
                    </div>
                    <div>
                      <div className="font-semibold text-card-foreground">Entrega Rápida</div>
                      <div className="text-sm text-muted-foreground">Metodologia Ágil</div>
                    </div>
                  </div>

                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center">
                      <TrendingUp className="w-6 h-6 text-primary" />
                    </div>
                    <div>
                      <div className="font-semibold text-card-foreground">Crescimento Contínuo</div>
                      <div className="text-sm text-muted-foreground">Suporte e Evolução</div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="absolute -top-4 -right-4 w-full h-full bg-primary/20 rounded-2xl -z-10 animate-float" />
            </div>
          </div>
        </div>
      </section>

      {/* Cases Section */}
      <section id="cases" className="py-20 px-4 bg-muted/30 animate-slide-up">
        <div className="container mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4 text-foreground text-balance">Cases de Sucesso</h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed">
              Conheça alguns projetos que transformaram negócios
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {cases.map((caseItem, index) => (
              <Card
                key={index}
                className="p-6 bg-card border-border hover:border-primary/50 transition-all duration-300 group cursor-pointer hover:scale-105"
                onClick={() => setSelectedCase(index)}
              >
                <div className="text-sm text-primary font-semibold mb-2">{caseItem.company}</div>
                <h3 className="text-xl font-bold mb-2 text-card-foreground">{caseItem.title}</h3>
                <div className="text-2xl font-bold text-primary mb-4">{caseItem.result}</div>
                <p className="text-muted-foreground leading-relaxed mb-4">{caseItem.description}</p>
                <div className="flex items-center text-primary group-hover:translate-x-2 transition-transform duration-300">
                  <span className="text-sm font-medium">Ver case completo</span>
                  <ArrowRight className="ml-2 w-4 h-4" />
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section id="contact" className="py-20 px-4 bg-primary relative overflow-hidden animate-slide-up">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-0 left-0 w-96 h-96 bg-primary-foreground rounded-full blur-3xl" />
          <div className="absolute bottom-0 right-0 w-96 h-96 bg-primary-foreground rounded-full blur-3xl" />
        </div>

        <div className="container mx-auto text-center relative z-10">
          <h2 className="text-4xl md:text-5xl font-bold mb-6 text-primary-foreground text-balance">
            Pronto para transformar seu negócio?
          </h2>
          <p className="text-xl text-primary-foreground/90 mb-8 max-w-2xl mx-auto leading-relaxed">
            Agende uma consultoria gratuita e descubra como podemos impulsionar seus resultados com tecnologia
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button
              size="lg"
              variant="secondary"
              className="text-lg px-8"
              onClick={() => window.location.href = "mailto:suporte@techlineconsultoriati.com?subject=Agendar%20Consultoria&body=Olá!%20Gostaria%20de%20agendar%20uma%20consultoria%20com%20a%20TechLine."}
            >
              Agendar Consultoria
              <ArrowRight className="ml-2 w-5 h-5" />
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="text-lg px-8 border-primary-foreground/20 text-primary-foreground hover:bg-primary-foreground/10 bg-transparent"
              onClick={handleWhatsAppClick}
            >
              (11) 92130-3448
            </Button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 px-4 bg-muted/30 border-t border-border animate-slide-up">
        <div className="container mx-auto">
          <div className="grid md:grid-cols-4 gap-8 mb-8">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <Image src="/logo-techline.png" alt="TechLine Logo" width={220} height={70} className="h-16 w-auto" />
              </div>
              <p className="text-sm text-muted-foreground leading-relaxed">
                Consultoria especializada em transformação digital e soluções tecnológicas
              </p>
            </div>

            <div>
              <h4 className="font-semibold mb-4 text-foreground">Serviços</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li>
                  <a href="#" className="hover:text-foreground transition-colors">
                    Desenvolvimento
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-foreground transition-colors">
                    Cloud Computing
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-foreground transition-colors">
                    Segurança
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-foreground transition-colors">
                    Consultoria
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="font-semibold mb-4 text-foreground">Empresa</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li>
                  <a href="#" className="hover:text-foreground transition-colors">
                    Sobre Nós
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-foreground transition-colors">
                    Cases
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-foreground transition-colors">
                    Blog
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-foreground transition-colors">
                    Carreiras
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="font-semibold mb-4 text-foreground">Contato</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li>suporte@techlineconsultoriati.com</li>
                <li>(11) 92130-3448</li>
                <li>São Paulo, Barueri</li>
              </ul>
            </div>
          </div>

          <div className="pt-8 border-t border-border text-center text-sm text-muted-foreground">
            <p>© 2025 TechLine Consultoria. Todos os direitos reservados.</p>
          </div>
        </div>
      </footer>

      {/* WhatsApp Button */}
      <button
        onClick={handleWhatsAppClick}
        className="fixed bottom-6 left-6 z-50 w-14 h-14 bg-[#25D366] hover:bg-[#20BA5A] text-white rounded-full shadow-lg hover:shadow-xl transition-all duration-300 flex items-center justify-center group hover:scale-110 animate-float"
        aria-label="Fale conosco no WhatsApp"
      >
        <MessageCircle className="w-7 h-7" />
        <span className="absolute left-full ml-3 bg-[#25D366] text-white px-3 py-2 rounded-lg text-sm font-medium whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none">
          Fale Conosco
        </span>
      </button>

      <Dialog open={selectedService !== null} onOpenChange={() => setSelectedService(null)}>
        <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
          {selectedService !== null && (
            <>
              <DialogHeader>
                <div className="w-16 h-16 bg-primary/10 rounded-lg flex items-center justify-center mb-4 text-primary">
                  {services[selectedService].icon}
                </div>
                <DialogTitle className="text-2xl">{services[selectedService].title}</DialogTitle>
                <DialogDescription className="text-base leading-relaxed">
                  {services[selectedService].details.fullDescription}
                </DialogDescription>
              </DialogHeader>

              <div className="space-y-6 mt-4">
                <div>
                  <h4 className="font-semibold text-lg mb-3 flex items-center gap-2">
                    <CheckCircle2 className="w-5 h-5 text-primary" />
                    Benefícios
                  </h4>
                  <ul className="space-y-2">
                    {services[selectedService].details.benefits.map((benefit, idx) => (
                      <li key={idx} className="flex items-start gap-2 text-muted-foreground">
                        <span className="text-primary mt-1">•</span>
                        <span>{benefit}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h4 className="font-semibold text-lg mb-3 flex items-center gap-2">
                    <Rocket className="w-5 h-5 text-primary" />
                    Tecnologias
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {services[selectedService].details.technologies.map((tech, idx) => (
                      <span key={idx} className="px-3 py-1 bg-primary/10 text-primary rounded-full text-sm">
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                <Button className="w-full" size="lg" onClick={handleWhatsAppClick}>
                  Solicitar Orçamento
                  <ArrowRight className="ml-2 w-4 h-4" />
                </Button>
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>

      <Dialog open={selectedCase !== null} onOpenChange={() => setSelectedCase(null)}>
        <DialogContent className="max-w-3xl max-h-[90vh] overflow-y-auto">
          {selectedCase !== null && (
            <>
              <DialogHeader>
                <div className="text-sm text-primary font-semibold mb-2">{cases[selectedCase].company}</div>
                <DialogTitle className="text-3xl">{cases[selectedCase].title}</DialogTitle>
                <div className="text-3xl font-bold text-primary my-4">{cases[selectedCase].result}</div>
              </DialogHeader>

              <div className="space-y-6">
                <div>
                  <h4 className="font-semibold text-lg mb-3 flex items-center gap-2">
                    <Target className="w-5 h-5 text-primary" />
                    Desafio
                  </h4>
                  <p className="text-muted-foreground leading-relaxed">{cases[selectedCase].details.challenge}</p>
                </div>

                <div>
                  <h4 className="font-semibold text-lg mb-3 flex items-center gap-2">
                    <Rocket className="w-5 h-5 text-primary" />
                    Solução
                  </h4>
                  <p className="text-muted-foreground leading-relaxed">{cases[selectedCase].details.solution}</p>
                </div>

                <div>
                  <h4 className="font-semibold text-lg mb-3 flex items-center gap-2">
                    <Award className="w-5 h-5 text-primary" />
                    Resultados
                  </h4>
                  <ul className="space-y-2">
                    {cases[selectedCase].details.results.map((result, idx) => (
                      <li key={idx} className="flex items-start gap-2">
                        <CheckCircle2 className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                        <span className="text-muted-foreground">{result}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="grid grid-cols-2 gap-4 pt-4 border-t">
                  <div>
                    <div className="text-sm text-muted-foreground mb-1">Duração do Projeto</div>
                    <div className="font-semibold">{cases[selectedCase].details.duration}</div>
                  </div>
                  <div>
                    <div className="text-sm text-muted-foreground mb-1">Equipe</div>
                    <div className="font-semibold">{cases[selectedCase].details.team}</div>
                  </div>
                </div>

                <Button className="w-full" size="lg" onClick={handleWhatsAppClick}>
                  Quero um Projeto Assim
                  <ArrowRight className="ml-2 w-4 h-4" />
                </Button>
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>
    </div>
  )
}
