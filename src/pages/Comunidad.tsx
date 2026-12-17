import { useEffect, useRef, useState } from "react";
import {
  CheckCircle2,
  Hash,
  MessageSquare,
  Send,
  TrendingUp,
  Users,
} from "lucide-react";
import { toast } from "sonner";
import { PageHeader } from "@/components/PageHeader";
import { Reveal } from "@/components/motion/Reveal";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { mockMessages } from "@/data/chat_data";
import type { ChatMessage } from "@/models/chat_model";
import { getSession, initialsFromName } from "@/lib/auth";
import { cn } from "@/lib/utils";

const temasPopulares = [
  { titulo: "Control natural de plagas", mensajes: 45, detalle: "Soluciones orgánicas que funcionan" },
  { titulo: "Mejores variedades para principiantes", mensajes: 38, detalle: "Qué sembrar si empiezas hoy" },
  { titulo: "Sistemas de riego automático", mensajes: 32, detalle: "Timer, goteros y ahorro de agua" },
];

const normas = [
  "Comparte conocimientos y experiencias constructivas.",
  "Respeta las opiniones y los métodos de otros hortelanos.",
  "Evita el spam y la promoción excesiva de productos.",
  "Pregunta sin miedo: todos estamos aprendiendo.",
];

const avatarTones = [
  "bg-rose-100 text-rose-800",
  "bg-amber-100 text-amber-900",
  "bg-sky-100 text-sky-900",
  "bg-violet-100 text-violet-900",
  "bg-emerald-100 text-emerald-900",
];

function toneFor(name: string) {
  const sum = [...name].reduce((total, char) => total + char.charCodeAt(0), 0);
  return avatarTones[sum % avatarTones.length];
}

export default function Comunidad() {
  const user = getSession();
  const [messages, setMessages] = useState<ChatMessage[]>(mockMessages);
  const [message, setMessage] = useState("");
  const listRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const list = listRef.current;
    if (list) list.scrollTop = list.scrollHeight;
  }, [messages]);

  const handleSend = (event?: React.FormEvent) => {
    event?.preventDefault();
    const text = message.trim();
    if (!text) return;

    const time = new Intl.DateTimeFormat("es-ES", {
      hour: "2-digit",
      minute: "2-digit",
    }).format(new Date());

    setMessages((prev) => [
      ...prev,
      {
        id: prev.reduce((max, item) => Math.max(max, item.id), 0) + 1,
        user: "Tú",
        initials: initialsFromName(user.name),
        message: text,
        time,
        isOwn: true,
      },
    ]);
    setMessage("");
  };

  return (
    <div className="space-y-6 lg:space-y-7">
      <PageHeader
        index="06"
        eyebrow="Conocimiento"
        title="Comunidad"
        description="Comparte experiencias, resuelve dudas y aprende con otros hortelanos."
      />

      <div className="grid grid-cols-1 items-start gap-5 lg:grid-cols-[1.6fr_1fr]">
        <Reveal className="min-w-0">
          <Card className="flex h-[600px] flex-col overflow-hidden rounded-2xl border-border/80 shadow-card sm:h-[640px]">
            <CardHeader className="flex flex-row items-center justify-between gap-3 space-y-0 border-b border-border/70 p-4 sm:p-5">
              <div className="flex min-w-0 items-center gap-3">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
                  <MessageSquare className="h-5 w-5" />
                </span>
                <div className="min-w-0">
                  <CardTitle className="truncate font-display text-lg font-semibold tracking-tight">
                    Chat general
                  </CardTitle>
                  <CardDescription className="mt-0.5 flex items-center gap-1.5 font-mono text-[9px] uppercase tracking-[0.1em]">
                    <Users className="h-3.5 w-3.5" />
                    256 miembros · comunidad de huertos
                  </CardDescription>
                </div>
              </div>
              <span className="hidden shrink-0 items-center gap-1.5 rounded-full border border-success/20 bg-success/[0.07] px-3 py-1.5 font-mono text-[9px] font-semibold uppercase tracking-[0.14em] text-success sm:inline-flex">
                <span className="h-1.5 w-1.5 rounded-full bg-success animate-pulse-soft" />
                12 en línea
              </span>
            </CardHeader>

            <div
              ref={listRef}
              className="scrollbar-slim flex-1 space-y-5 overflow-y-auto bg-muted/25 p-4 sm:p-5"
              aria-label="Mensajes del chat general"
              role="log"
            >
              {messages.map((msg) => (
                <div
                  key={msg.id}
                  className={cn("flex gap-3", msg.isOwn && "flex-row-reverse")}
                >
                  <Avatar className="mt-0.5 h-9 w-9 shrink-0">
                    <AvatarFallback
                      className={cn(
                        "font-mono text-[10px] font-bold",
                        msg.isOwn
                          ? "bg-primary text-primary-foreground"
                          : toneFor(msg.user),
                      )}
                    >
                      {msg.initials}
                    </AvatarFallback>
                  </Avatar>
                  <div className={cn("flex min-w-0 max-w-[82%] flex-col sm:max-w-[72%]", msg.isOwn && "items-end")}>
                    <div className="mb-1 flex items-baseline gap-2">
                      <span className="text-xs font-semibold text-foreground">{msg.user}</span>
                      <span className="font-mono text-[9px] uppercase tracking-[0.06em] text-muted-foreground">{msg.time}</span>
                    </div>
                    <div
                      className={cn(
                        "rounded-2xl px-4 py-2.5 text-[13.5px] leading-relaxed shadow-sm",
                        msg.isOwn
                          ? "rounded-tr-md bg-primary text-primary-foreground"
                          : "rounded-tl-md border border-border/70 bg-card text-foreground",
                      )}
                    >
                      <p className="whitespace-pre-wrap break-words">{msg.message}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <form onSubmit={handleSend} className="border-t border-border/70 bg-card p-3.5 sm:p-4">
              <div className="flex items-center gap-2">
                <label htmlFor="mensaje-comunidad" className="sr-only">
                  Escribe tu mensaje
                </label>
                <Input
                  id="mensaje-comunidad"
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Escribe tu mensaje en la comunidad…"
                  autoComplete="off"
                  className="h-11 min-w-0 flex-1 rounded-lg border-border/80 bg-muted/30 text-sm shadow-none"
                />
                <Button
                  type="submit"
                  disabled={!message.trim()}
                  aria-label="Enviar mensaje"
                  className="h-11 shrink-0 rounded-lg px-3.5 text-[13px] font-semibold sm:px-4"
                >
                  <Send className="h-4 w-4" />
                  <span className="hidden sm:inline">Enviar</span>
                </Button>
              </div>
            </form>
          </Card>
        </Reveal>

        <div className="min-w-0 space-y-5">
          <Reveal delay={80} className="min-w-0">
            <Card className="rounded-2xl border-border/80 shadow-card">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 font-display text-lg font-semibold tracking-tight">
                  <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-water/10 text-water">
                    <TrendingUp className="h-[18px] w-[18px]" />
                  </span>
                  Temas populares
                </CardTitle>
                <CardDescription>Lo más comentado esta semana.</CardDescription>
              </CardHeader>
              <CardContent className="space-y-2">
                {temasPopulares.map((tema) => (
                  <button
                    key={tema.titulo}
                    type="button"
                    onClick={() =>
                      toast.info("Tema de demostración", {
                        description: `“${tema.titulo}” tendría su propio hilo en la versión completa.`,
                      })
                    }
                    className="flex w-full items-center gap-3 rounded-lg border border-border/80 bg-card p-3 text-left transition hover:border-primary/25 hover:bg-muted/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                  >
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-muted text-muted-foreground">
                      <Hash className="h-4 w-4" />
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block truncate text-[13px] font-semibold text-foreground">
                        {tema.titulo}
                      </span>
                      <span className="mt-0.5 block truncate text-[11.5px] text-muted-foreground">
                        {tema.detalle}
                      </span>
                    </span>
                    <Badge
                      variant="outline"
                      className="shrink-0 rounded-full border-border/80 bg-muted/50 px-2.5 py-1 text-[10.5px] font-semibold text-muted-foreground"
                    >
                      {tema.mensajes}
                    </Badge>
                  </button>
                ))}
              </CardContent>
            </Card>
          </Reveal>

          <Reveal delay={140} className="min-w-0">
            <Card className="rounded-2xl border-border/80 shadow-card">
              <CardHeader>
                <CardTitle className="font-display text-lg font-semibold tracking-tight">
                  Normas de la comunidad
                </CardTitle>
                <CardDescription>Cuatro acuerdos para mantener un buen ambiente.</CardDescription>
              </CardHeader>
              <CardContent className="space-y-3">
                {normas.map((norma) => (
                  <div key={norma} className="flex items-start gap-2.5">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-success" />
                    <p className="text-[13px] leading-relaxed text-muted-foreground">{norma}</p>
                  </div>
                ))}
              </CardContent>
            </Card>
          </Reveal>
        </div>
      </div>
    </div>
  );
}
