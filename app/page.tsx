"use client"

import type React from "react"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import {
  Zap,
  TrendingUp,
  Clock,
  DollarSign,
  Target,
  Mail,
  Phone,
  ArrowRight,
  CheckCircle2,
  BarChart3,
  Users,
  Shield,
  Settings,
} from "lucide-react"
import { useState } from "react"
import { useScrollAnimation } from "@/hooks/use-scroll-animation"
import { toast } from "@/hooks/use-toast"

export default function Page() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    company: "",
  })
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isSubmitted, setIsSubmitted] = useState(false)

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId)
    if (element) {
      element.scrollIntoView({ behavior: "smooth", block: "start" })
    }
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      })

      const data = await response.json()

      if (response.ok) {
        setIsSubmitted(true)
        toast({
          title: "¡Éxito!",
          description: data.message || "Hemos recibido tus datos. Nos pondremos en contacto contigo pronto.",
          variant: "default",
        })
        // Reset form
        setFormData({
          name: "",
          email: "",
          phone: "",
          company: "",
        })
      } else {
        toast({
          title: "Error",
          description: data.error || "Hubo un problema al enviar tus datos. Por favor, inténtalo de nuevo.",
          variant: "destructive",
        })
      }
    } catch (error) {
      console.error("[v0] Form submission error:", error)
      toast({
        title: "Error",
        description: "No se pudo enviar el formulario. Por favor, verifica tu conexión e inténtalo de nuevo.",
        variant: "destructive",
      })
    } finally {
      setIsSubmitting(false)
    }
  }

  const heroAnimation = useScrollAnimation()
  const casosAnimation = useScrollAnimation()
  const beneficiosAnimation = useScrollAnimation()
  const procesoAnimation = useScrollAnimation()
  const ctaAnimation = useScrollAnimation()
  const contactoAnimation = useScrollAnimation()

  return (
    <div className="min-h-screen">
      <nav className="fixed top-0 w-full z-50 bg-white/90 backdrop-blur-xl border-b border-border/50 shadow-lg">
        <div className="container mx-auto px-6 py-1">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <img src="/images/ainova-brain-icon.png" alt="Ainova Brain" className="h-10 w-10" />
              <img src="/images/ainova-text-logo.png" alt="Ainova Systems" className="h-14 w-auto" />
            </div>
            <div className="hidden md:flex items-center gap-8">
              <a
                href="#casos"
                className="text-sm font-medium text-muted-foreground hover:text-primary transition-all duration-300 hover:scale-105 relative after:absolute after:bottom-0 after:left-0 after:h-0.5 after:w-0 after:bg-primary after:transition-all after:duration-300 hover:after:w-full"
              >
                Casos de Éxito
              </a>
              <a
                href="#proceso"
                className="text-sm font-medium text-muted-foreground hover:text-primary transition-all duration-300 hover:scale-105 relative after:absolute after:bottom-0 after:left-0 after:h-0.5 after:w-0 after:bg-primary after:transition-all after:duration-300 hover:after:w-full"
              >
                Proceso
              </a>
              <button
                onClick={() => scrollToSection("contacto-info")}
                className="text-sm font-medium text-muted-foreground hover:text-primary transition-all duration-300 hover:scale-105 relative after:absolute after:bottom-0 after:left-0 after:h-0.5 after:w-0 after:bg-primary after:transition-all after:duration-300 hover:after:w-full"
              >
                Contacto
              </button>
              <Button
                onClick={() => scrollToSection("contacto")}
                size="sm"
                className="bg-gradient-to-r from-primary to-accent text-white hover:shadow-xl hover:scale-105 transition-all duration-300 border-0"
              >
                Consultoría Gratuita
              </Button>
            </div>
          </div>
        </div>
      </nav>

      <section
        ref={heroAnimation.ref}
        className={`pt-40 pb-16 px-4 bg-gradient-to-br from-background via-muted/20 to-background relative overflow-hidden transition-all duration-1000 ${
          heroAnimation.isVisible ? "animate-fade-in" : "opacity-0"
        }`}
      >
        <div className="absolute inset-0 bg-grid-pattern opacity-5"></div>
        <div className="container mx-auto text-center max-w-5xl relative z-10">
          <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight mb-6 text-balance leading-tight">
            Impulsa tu Empresa con{" "}
            <span className="bg-gradient-to-r from-primary via-accent to-secondary bg-clip-text text-transparent">
              Inteligencia Artificial
            </span>{" "}
            y Automatización
          </h1>
          <p className="text-xl md:text-2xl font-bold text-foreground/90 mb-3 text-pretty leading-relaxed">
            El futuro avanza rápido: las empresas que usan IA correctamente ahorran tiempo y mano de obra.
          </p>
          <p className="text-xl md:text-2xl font-bold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent mb-8">
            No te quedes atrás
          </p>
        </div>
      </section>

      <section
        id="casos"
        ref={casosAnimation.ref}
        className={`py-16 px-4 transition-all duration-1000 ${
          casosAnimation.isVisible ? "animate-slide-up" : "opacity-0 translate-y-10"
        }`}
      >
        <div className="container mx-auto">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4 text-balance">Casos de Éxito</h2>
            <p className="text-lg text-muted-foreground text-pretty">
              Transformaciones reales con beneficios medibles para tu negocio
            </p>
          </div>
          <div className="grid md:grid-cols-2 gap-6 max-w-5xl mx-auto">
            <Card className="border-2 hover:border-primary hover:shadow-2xl transition-all duration-300 hover:scale-[1.02] group card-glow bg-white/80 backdrop-blur-sm">
              <CardHeader>
                <div className="bg-gradient-to-br from-primary/10 to-accent/10 w-14 h-14 rounded-xl flex items-center justify-center mb-3 group-hover:scale-110 transition-transform duration-300">
                  <Clock className="w-7 h-7 text-primary" />
                </div>
                <CardTitle className="text-xl">Gestión Automática de Citas y Recordatorios</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground mb-4 leading-relaxed">
                  Sistema inteligente que programa citas, envía recordatorios automáticos y optimiza calendarios sin
                  intervención humana.
                </p>
                <div className="bg-gradient-to-br from-primary/10 to-accent/10 p-4 rounded-xl border border-primary/20">
                  <p className="text-primary font-bold text-base">
                    Reduce errores y libera tiempo del personal para tareas de mayor valor
                  </p>
                </div>
              </CardContent>
            </Card>

            <Card className="border-2 hover:border-primary hover:shadow-2xl transition-all duration-300 hover:scale-[1.02] group card-glow bg-white/80 backdrop-blur-sm">
              <CardHeader>
                <div className="bg-gradient-to-br from-primary/10 to-accent/10 w-14 h-14 rounded-xl flex items-center justify-center mb-3 group-hover:scale-110 transition-transform duration-300">
                  <Target className="w-7 h-7 text-primary" />
                </div>
                <CardTitle className="text-xl">Seguimiento de Leads y Clientes Potenciales</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground mb-4 leading-relaxed">
                  Automatización completa del proceso de captación, seguimiento y conversión de leads con IA predictiva.
                </p>
                <div className="bg-gradient-to-br from-primary/10 to-accent/10 p-4 rounded-xl border border-primary/20">
                  <p className="text-primary font-bold text-base">
                    Mejora notablemente las conversiones y reduce el trabajo manual del equipo comercial
                  </p>
                </div>
              </CardContent>
            </Card>

            <Card className="border-2 hover:border-primary hover:shadow-2xl transition-all duration-300 hover:scale-[1.02] group card-glow bg-white/80 backdrop-blur-sm">
              <CardHeader>
                <div className="bg-gradient-to-br from-primary/10 to-accent/10 w-14 h-14 rounded-xl flex items-center justify-center mb-3 group-hover:scale-110 transition-transform duration-300">
                  <DollarSign className="w-7 h-7 text-primary" />
                </div>
                <CardTitle className="text-xl">Facturación y Envío de Presupuestos Automatizados</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground mb-4 leading-relaxed">
                  Generación, envío y seguimiento automático de facturas y presupuestos con recordatorios inteligentes.
                </p>
                <div className="bg-gradient-to-br from-primary/10 to-accent/10 p-4 rounded-xl border border-primary/20">
                  <p className="text-primary font-bold text-base">
                    Ahorra tiempo considerable en gestión administrativa y mejora el flujo de caja
                  </p>
                </div>
              </CardContent>
            </Card>

            <Card className="border-2 hover:border-primary hover:shadow-2xl transition-all duration-300 hover:scale-[1.02] group card-glow bg-white/80 backdrop-blur-sm">
              <CardHeader>
                <div className="bg-gradient-to-br from-primary/10 to-accent/10 w-14 h-14 rounded-xl flex items-center justify-center mb-3 group-hover:scale-110 transition-transform duration-300">
                  <BarChart3 className="w-7 h-7 text-primary" />
                </div>
                <CardTitle className="text-xl">Alertas y Reportes Inteligentes</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground mb-4 leading-relaxed">
                  Análisis automático de datos con alertas en tiempo real y reportes personalizados para decisiones
                  rápidas.
                </p>
                <div className="bg-gradient-to-br from-primary/10 to-accent/10 p-4 rounded-xl border border-primary/20">
                  <p className="text-primary font-bold text-base">
                    Reduce significativamente las horas de seguimiento manual y análisis de datos
                  </p>
                </div>
              </CardContent>
            </Card>
          </div>
          <div className="mt-16 max-w-4xl mx-auto text-center">
            <p className="text-2xl md:text-3xl font-extrabold bg-gradient-to-r from-primary via-accent to-secondary bg-clip-text text-transparent leading-relaxed px-4 py-6 animate-pulse-slow">
              Esto son solo algunos ejemplos, casi todo puede automatizarse y adaptarse a las necesidades de tu negocio
            </p>
          </div>
        </div>
      </section>

      <section
        id="beneficios"
        ref={beneficiosAnimation.ref}
        className={`py-16 px-4 bg-gradient-to-br from-muted/30 to-background transition-all duration-1000 ${
          beneficiosAnimation.isVisible ? "animate-fade-slide" : "opacity-0 translate-y-10"
        }`}
      >
        <div className="container mx-auto">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4 text-balance">Beneficios de Ainova Systems</h2>
            <p className="text-lg text-muted-foreground text-pretty">
              Por qué somos tu mejor opción para automatizar tu negocio
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto">
            <Card className="text-center hover:shadow-2xl transition-all duration-300 hover:scale-[1.02] border-2 hover:border-primary group card-glow bg-white/80 backdrop-blur-sm">
              <CardContent className="pt-8">
                <div className="bg-gradient-to-br from-primary/10 to-accent/10 w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-4 group-hover:shadow-lg transition-shadow duration-300 group-hover:scale-110 transition-all duration-300 group-hover:rotate-6">
                  <Shield className="w-8 h-8 text-primary" />
                </div>
                <h3 className="font-bold text-xl mb-3">100% Adaptable</h3>
                <p className="text-muted-foreground leading-relaxed">
                  Servicios completamente personalizados y adaptados a las necesidades específicas de tu empresa
                </p>
              </CardContent>
            </Card>

            <Card className="text-center hover:shadow-2xl transition-all duration-300 hover:scale-[1.02] border-2 hover:border-primary group card-glow bg-white/80 backdrop-blur-sm">
              <CardContent className="pt-8">
                <div className="bg-gradient-to-br from-primary/10 to-accent/10 w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-4 group-hover:shadow-lg transition-shadow duration-300 group-hover:scale-110 transition-all duration-300 group-hover:rotate-6">
                  <Users className="w-8 h-8 text-primary" />
                </div>
                <h3 className="font-bold text-xl mb-3">Comunicación Constante</h3>
                <p className="text-muted-foreground leading-relaxed">
                  Acompañamiento continuo durante todo el proceso de implementación y soporte post-venta
                </p>
              </CardContent>
            </Card>

            <Card className="text-center hover:shadow-2xl transition-all duration-300 hover:scale-[1.02] border-2 hover:border-primary group card-glow bg-white/80 backdrop-blur-sm">
              <CardContent className="pt-8">
                <div className="bg-gradient-to-br from-primary/10 to-accent/10 w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-4 group-hover:shadow-lg transition-shadow duration-300 group-hover:scale-110 transition-all duration-300 group-hover:rotate-6">
                  <TrendingUp className="w-8 h-8 text-primary" />
                </div>
                <h3 className="font-bold text-xl mb-3">Resultados Medibles</h3>
                <p className="text-muted-foreground leading-relaxed">
                  Ahorro de tiempo y costes con métricas claras y resultados tangibles desde el primer día
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      <section
        id="proceso"
        ref={procesoAnimation.ref}
        className={`py-16 px-4 transition-all duration-1000 ${
          procesoAnimation.isVisible ? "animate-slide-up" : "opacity-0 translate-y-10"
        }`}
      >
        <div className="container mx-auto">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4 text-balance">Proceso Claro y Simple</h2>
            <p className="text-lg text-muted-foreground text-pretty">
              Cuatro pasos para transformar tu negocio con automatización e IA
            </p>
          </div>
          <div className="grid md:grid-cols-4 gap-6 max-w-6xl mx-auto">
            <Card className="relative hover:shadow-2xl transition-all duration-300 hover:scale-[1.02] border-2 hover:border-primary group card-glow bg-white/80 backdrop-blur-sm">
              <div className="absolute -top-6 left-1/2 -translate-x-1/2 bg-gradient-to-r from-primary to-accent text-white w-12 h-12 rounded-full flex items-center justify-center text-xl font-bold shadow-lg group-hover:scale-110 transition-transform duration-300">
                1
              </div>
              <CardContent className="pt-12 text-center">
                <CheckCircle2 className="w-10 h-10 text-primary mx-auto mb-4 group-hover:scale-110 transition-transform duration-300" />
                <h3 className="font-bold text-lg mb-3">Consultoría Gratuita</h3>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  Agenda una llamada sin compromiso para conocer tu negocio y explorar oportunidades
                </p>
              </CardContent>
            </Card>

            <Card className="relative hover:shadow-2xl transition-all duration-300 hover:scale-[1.02] border-2 hover:border-primary group card-glow bg-white/80 backdrop-blur-sm">
              <div className="absolute -top-6 left-1/2 -translate-x-1/2 bg-gradient-to-r from-primary to-accent text-white w-12 h-12 rounded-full flex items-center justify-center text-xl font-bold shadow-lg group-hover:scale-110 transition-transform duration-300">
                2
              </div>
              <CardContent className="pt-12 text-center">
                <Target className="w-10 h-10 text-primary mx-auto mb-4 group-hover:scale-110 transition-transform duration-300" />
                <h3 className="font-bold text-lg mb-3">Análisis Personalizado</h3>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  Estudiamos tus procesos e identificamos las mejores oportunidades de automatización
                </p>
              </CardContent>
            </Card>

            <Card className="relative hover:shadow-2xl transition-all duration-300 hover:scale-[1.02] border-2 hover:border-primary group card-glow bg-white/80 backdrop-blur-sm">
              <div className="absolute -top-6 left-1/2 -translate-x-1/2 bg-gradient-to-r from-primary to-accent text-white w-12 h-12 rounded-full flex items-center justify-center text-xl font-bold shadow-lg group-hover:scale-110 transition-transform duration-300">
                3
              </div>
              <CardContent className="pt-12 text-center">
                <Zap className="w-10 h-10 text-primary mx-auto mb-4 group-hover:scale-110 transition-transform duration-300" />
                <h3 className="font-bold text-lg mb-3">Implementación Adaptada</h3>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  Desarrollamos soluciones personalizadas con seguimiento continuo y soporte completo
                </p>
              </CardContent>
            </Card>

            <Card className="relative hover:shadow-2xl transition-all duration-300 hover:scale-[1.02] border-2 hover:border-primary group card-glow bg-white/80 backdrop-blur-sm">
              <div className="absolute -top-6 left-1/2 -translate-x-1/2 bg-gradient-to-r from-primary to-accent text-white w-12 h-12 rounded-full flex items-center justify-center text-xl font-bold shadow-lg group-hover:scale-110 transition-transform duration-300">
                4
              </div>
              <CardContent className="pt-12 text-center">
                <Settings className="w-10 h-10 text-primary mx-auto mb-4 group-hover:scale-110 transition-transform duration-300" />
                <h3 className="font-bold text-lg mb-3">Soporte y Mantenimiento</h3>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  Seguimiento continuo y soporte técnico para garantizar el éxito a largo plazo
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      <section
        ref={ctaAnimation.ref}
        className={`py-16 px-4 bg-gradient-to-br from-primary via-accent to-primary relative overflow-hidden transition-all duration-1000 ${
          ctaAnimation.isVisible ? "animate-fade-in" : "opacity-0"
        }`}
      >
        <div className="container mx-auto text-center max-w-4xl relative z-10">
          <h2 className="text-3xl md:text-4xl font-bold mb-4 text-white text-balance">
            ¿Listo para Automatizar tu Negocio?
          </h2>
          <p className="text-lg md:text-xl mb-8 text-white/90 max-w-2xl mx-auto text-pretty leading-relaxed">
            No esperes más. Agenda una consultoría gratuita sin compromiso y descubre cómo podemos ayudarte a lograr una
            gran ventaja competitiva con IA y automatización.
          </p>
          <Button
            onClick={() => scrollToSection("contacto")}
            size="lg"
            variant="secondary"
            className="bg-white text-primary hover:bg-white/90 hover:scale-105 transition-all duration-300 shadow-2xl hover:shadow-3xl text-base px-8 py-6 font-bold"
          >
            Agenda tu Consultoría Gratuita <ArrowRight className="ml-2 w-5 h-5" />
          </Button>
        </div>
      </section>

      <section
        id="contacto"
        ref={contactoAnimation.ref}
        className={`py-16 px-4 bg-gradient-to-br from-muted/30 to-background transition-all duration-1000 ${
          contactoAnimation.isVisible ? "animate-fade-slide" : "opacity-0 translate-y-10"
        }`}
      >
        <div className="container mx-auto max-w-4xl">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4 text-balance">Contacta con Nosotros</h2>
            <p className="text-lg text-muted-foreground text-pretty">
              Estamos aquí para ayudarte a dar el siguiente paso hacia la automatización
            </p>
          </div>
          <Card className="border-2 hover:shadow-2xl transition-shadow duration-300 card-glow bg-white/80 backdrop-blur-sm">
            {!isSubmitted ? (
              <>
                <CardHeader>
                  <CardTitle className="text-2xl">Envíanos tus Datos</CardTitle>
                  <CardDescription>Completa el formulario y nos pondremos en contacto contigo</CardDescription>
                </CardHeader>
                <CardContent>
                  <form onSubmit={handleSubmit} className="space-y-4">
                    <div className="space-y-2">
                      <Label htmlFor="name">Nombre completo *</Label>
                      <Input
                        id="name"
                        placeholder="Tu nombre"
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        required
                        disabled={isSubmitting}
                        className="hover:border-primary transition-colors duration-300 focus:ring-2 focus:ring-primary"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="email">Email *</Label>
                      <Input
                        id="email"
                        type="email"
                        placeholder="tu@email.com"
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        required
                        disabled={isSubmitting}
                        className="hover:border-primary transition-colors duration-300 focus:ring-2 focus:ring-primary"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="phone">Teléfono</Label>
                      <Input
                        id="phone"
                        type="tel"
                        placeholder="+34 XXX XXX XXX"
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        disabled={isSubmitting}
                        className="hover:border-primary transition-colors duration-300 focus:ring-2 focus:ring-primary"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="company">Empresa</Label>
                      <Input
                        id="company"
                        placeholder="Nombre de tu empresa"
                        value={formData.company}
                        onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                        disabled={isSubmitting}
                        className="hover:border-primary transition-colors duration-300 focus:ring-2 focus:ring-primary"
                      />
                    </div>
                    <Button
                      type="submit"
                      disabled={isSubmitting}
                      className="w-full bg-gradient-to-r from-primary to-accent text-white hover:shadow-xl hover:scale-[1.02] transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
                      size="lg"
                    >
                      {isSubmitting ? "Enviando..." : "Enviar Datos"} <ArrowRight className="ml-2 w-4 h-4" />
                    </Button>
                  </form>
                </CardContent>
              </>
            ) : (
              <CardContent className="py-16 text-center">
                <div className="flex flex-col items-center gap-6">
                  <div className="bg-gradient-to-br from-green-500/10 to-green-600/10 w-20 h-20 rounded-full flex items-center justify-center">
                    <CheckCircle2 className="w-12 h-12 text-green-600" />
                  </div>
                  <div className="space-y-3">
                    <h3 className="text-2xl font-bold text-foreground">¡Formulario Enviado con Éxito!</h3>
                    <p className="text-lg text-muted-foreground max-w-md mx-auto leading-relaxed">
                      Gracias por contactarnos. Hemos recibido tus datos y nos pondremos en contacto contigo muy pronto.
                    </p>
                  </div>
                  <Button
                    onClick={() => {
                      setIsSubmitted(false)
                      setFormData({ name: "", email: "", phone: "", company: "" })
                    }}
                    variant="outline"
                    className="mt-4 hover:bg-primary hover:text-white transition-all duration-300"
                  >
                    Enviar Otro Formulario
                  </Button>
                </div>
              </CardContent>
            )}
          </Card>
        </div>
      </section>

      <section id="contacto-info" className="py-12 px-4 bg-white border-t border-border">
        <div className="container mx-auto max-w-4xl">
          <div className="flex flex-col md:flex-row justify-center items-center gap-8">
            <div className="flex items-center gap-3 hover:scale-105 transition-transform duration-300 group">
              <div className="bg-gradient-to-br from-primary/10 to-accent/10 p-3 rounded-xl group-hover:shadow-lg transition-shadow duration-300">
                <Mail className="w-6 h-6 text-primary" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Email</p>
                <a
                  href="mailto:hola@ainovasystems.es"
                  className="font-semibold text-foreground hover:text-primary transition-colors duration-300"
                >
                  hola@ainovasystems.es
                </a>
              </div>
            </div>
            <div className="flex items-center gap-3 hover:scale-105 transition-transform duration-300 group">
              <div className="bg-gradient-to-br from-primary/10 to-accent/10 p-3 rounded-xl group-hover:shadow-lg transition-shadow duration-300">
                <Phone className="w-6 h-6 text-primary" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Teléfono</p>
                <a
                  href="tel:+34644353921"
                  className="font-semibold text-foreground hover:text-primary transition-colors duration-300"
                >
                  644 353 921
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      <footer className="py-8 px-4 border-t border-border bg-white">
        <div className="container mx-auto text-center">
          <div className="flex justify-center mb-4">
            <img src="/images/ainova-logo-full.png" alt="Ainova Systems" className="h-32 w-auto opacity-90" />
          </div>
          <p className="text-sm text-muted-foreground">© 2025 Ainova Systems. Todos los derechos reservados.</p>
        </div>
      </footer>
    </div>
  )
}
