"use client"

import { CheckCircle2, Phone, Mail } from "lucide-react"
import { Button } from "@/components/ui/button"
import Image from "next/image"

export default function Home() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Header / Hero Section */}
      <header className="relative overflow-hidden bg-gradient-to-b from-secondary to-background pt-12 pb-24 px-4 sm:px-6 lg:px-8">
        <div className="absolute inset-0 opacity-5">
          <div
            className="h-full w-full"
            style={{
              backgroundImage:
                "linear-gradient(0deg, transparent 24%, rgba(59, 130, 246, .05) 25%, rgba(59, 130, 246, .05) 26%, transparent 27%, transparent 74%, rgba(59, 130, 246, .05) 75%, rgba(59, 130, 246, .05) 76%, transparent 77%, transparent), linear-gradient(90deg, transparent 24%, rgba(59, 130, 246, .05) 25%, rgba(59, 130, 246, .05) 26%, transparent 27%, transparent 74%, rgba(59, 130, 246, .05) 75%, rgba(59, 130, 246, .05) 76%, transparent 77%, transparent)",
              backgroundSize: "50px 50px",
            }}
          />
        </div>

        <div className="relative z-10 max-w-6xl mx-auto">
          <div className="mb-8">
            <Image
              src="/energoland-logo.png"
              alt="ENERGOLAND Logo"
              width={400}
              height={100}
              className="h-auto w-auto max-w-full"
            />
          </div>

          <h1 className="text-5xl sm:text-6xl font-bold text-foreground mb-4 text-balance">Petr Landsmann</h1>
          <p className="text-xl text-muted-foreground mb-2">Revizní technik elektro bez omezení napětí</p>

          <blockquote className="border-l-4 border-accent pl-6 py-4 mb-8">
            <p className="text-2xl font-light text-foreground text-balance">
              Výchozí a pravidelné revize elektro – rychle, odborně, spolehlivě
            </p>
          </blockquote>

          <div className="flex flex-wrap gap-4">
            <Button size="lg" className="bg-accent hover:bg-accent/90 text-accent-foreground gap-2">
              <Phone className="w-4 h-4" />
              Zavolat nyní
            </Button>
            <Button size="lg" variant="outline" className="gap-2 bg-transparent">
              <Mail className="w-4 h-4" />
              Napsat e-mail
            </Button>
          </div>
        </div>
      </header>

      {/* About / Profile Section */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-background">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl font-bold mb-8 text-foreground">O mně</h2>

          <div className="grid md:grid-cols-2 gap-12">
            <div>
              <p className="text-lg text-muted-foreground mb-6 leading-relaxed">
                Jsem profesionální revizní technik elektro se spcializací na diagnostiku a kontrolu elektroinstalací
                všech typů napětí. Moje služby jsou zaměřeny na bezpečnost a kvalitu provedení.
              </p>

              <div className="space-y-4">
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-accent mt-1 flex-shrink-0" />
                  <div>
                    <p className="font-semibold text-foreground">Zkušenost</p>
                    <p className="text-muted-foreground">Více než 30 let v oboru elektro</p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-accent mt-1 flex-shrink-0" />
                  <div>
                    <p className="font-semibold text-foreground">Certifikace</p>
                    <p className="text-muted-foreground">Revizní technik od roku 2010</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-secondary rounded-lg p-8">
              <h3 className="text-lg font-semibold text-foreground mb-6">Registrační údaje</h3>

              <div className="space-y-4">
                <div className="border-b border-border pb-4">
                  <p className="text-sm text-muted-foreground mb-1">Identifikační číslo</p>
                  <p className="text-lg font-mono text-foreground">41263448</p>
                </div>

                <div>
                  <p className="text-sm text-muted-foreground mb-1">TIČR Evidence</p>
                  <p className="text-lg font-mono text-foreground">3815/25/R-EZ-E1A</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-secondary">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl font-bold mb-12 text-foreground">Provádím tyto revize</h2>

          <div className="grid md:grid-cols-3 gap-6">
            <div className="bg-background rounded-lg p-8 border border-border">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-8 h-8 rounded-full bg-accent/10 flex items-center justify-center">
                  <CheckCircle2 className="w-5 h-5 text-accent" />
                </div>
                <h3 className="font-semibold text-foreground text-lg">Revize elektroinstalací</h3>
              </div>
              <p className="text-muted-foreground">
                Revize elektroinstalací nízkého i vysokého napětí s kompletní diagnostikou
              </p>
            </div>

            <div className="bg-background rounded-lg p-8 border border-border">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-8 h-8 rounded-full bg-accent/10 flex items-center justify-center">
                  <CheckCircle2 className="w-5 h-5 text-accent" />
                </div>
                <h3 className="font-semibold text-foreground text-lg">Revize hromosvodů</h3>
              </div>
              <p className="text-muted-foreground">Kontrola a certifikace hromosvodů pro zajištění bezpečnosti budov</p>
            </div>

            <div className="bg-background rounded-lg p-8 border border-border">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-8 h-8 rounded-full bg-accent/10 flex items-center justify-center">
                  <CheckCircle2 className="w-5 h-5 text-accent" />
                </div>
                <h3 className="font-semibold text-foreground text-lg">Revize elektrických zařízení</h3>
              </div>
              <p className="text-muted-foreground">
                Revize elektrických spotřebičů, strojů a nářadí podle platných norem
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* References Section */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-background">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl font-bold mb-12 text-foreground">Reference</h2>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { name: "TESCO ČR", badge: "Maloobchod" },
              { name: "CEREA a.s.", badge: "Zemědělství" },
              { name: "LESOŠKOLKY s.r.o.", badge: "Vzdělání" },
              { name: "Národní hřebčín Kladruby n/L", badge: "Chov koní" },
            ].map((ref, idx) => (
              <div
                key={idx}
                className="bg-secondary rounded-lg p-6 border border-border hover:border-accent transition-colors"
              >
                <p className="font-semibold text-foreground mb-2">{ref.name}</p>
                <span className="inline-block px-3 py-1 bg-accent/10 text-accent text-sm rounded-full">
                  {ref.badge}
                </span>
              </div>
            ))}
          </div>

          <div className="mt-8 p-6 bg-secondary rounded-lg border border-border">
            <p className="text-sm text-muted-foreground text-center">
              A dalších 15+ uspokojených klientů z řad podnikatelů a domácností
            </p>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-primary text-primary-foreground">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl font-bold mb-4 text-balance">Pojďte do kontaktu</h2>
          <p className="text-lg opacity-90 mb-12 text-balance">
            Jsem připraven vám poskytnout odbornou revizi a technickou konzultaci
          </p>

          <div className="grid md:grid-cols-2 gap-8 mb-12">
            <div className="bg-white/10 backdrop-blur rounded-lg p-8">
              <h3 className="text-xl font-semibold mb-6 flex items-center gap-3">
                <Phone className="w-6 h-6" />
                Telefon
              </h3>
              <a href="tel:+420602413116" className="text-2xl font-bold hover:underline">
                +420 602 413 116
              </a>
              <p className="text-sm opacity-75 mt-2">Volejte pracovní dny 8:00 - 18:00</p>
            </div>

            <div className="bg-white/10 backdrop-blur rounded-lg p-8">
              <h3 className="text-xl font-semibold mb-6 flex items-center gap-3">
                <Mail className="w-6 h-6" />
                Email
              </h3>
              <a href="mailto:petr.landsmann@seznam.cz" className="text-2xl font-bold hover:underline break-all">
                petr.landsmann@seznam.cz
              </a>
              <p className="text-sm opacity-75 mt-2">Odpovídám do 24 hodin</p>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row gap-4">
            <Button size="lg" asChild className="bg-white text-primary hover:bg-gray-100">
              <a href="tel:+420602413116">Zavolat nyní</a>
            </Button>
            <Button
              size="lg"
              asChild
              variant="outline"
              className="border-white text-white hover:bg-white/10 bg-transparent"
            >
              <a href="mailto:petr.landsmann@seznam.cz">Napsat e-mail</a>
            </Button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-secondary border-t border-border py-8 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto text-center">
          <p className="text-muted-foreground">
            © {new Date().getFullYear()} ENERGOLAND – Petr Landsmann. Všechna práva vyhrazena.
          </p>
        </div>
      </footer>
    </div>
  )
}
