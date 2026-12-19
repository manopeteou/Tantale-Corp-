// Ce composant relie les coordonnées disponibles par un circuit SVG accessible.
// Les valeurs restent des liens HTML, même lorsque le mouvement est réduit ou absent.
"use client";

import Image from "next/image";
import { Check, Copy, Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import {
  animate,
  motion,
  useInView,
  useMotionValue,
  useReducedMotion,
} from "motion/react";
import { useEffect, useRef, useState } from "react";

import { Button } from "@/components/ui/Button";
import { useHydrated } from "@/lib/useHydrated";
import { motionDurations, motionOffsets, motionSprings } from "@/lib/motion";

/**
 * Identifiant stable déterminant l’icône, le tracé et l’emplacement d’une coordonnée.
 */
export type ContactChannelId = "phone" | "whatsapp" | "email" | "address";

/**
 * Coordonnée publique et destination associée à un nœud du circuit.
 */
export type ContactChannel = {
  /** Type de coordonnée utilisé pour sélectionner son tracé SVG. */
  id: ContactChannelId;
  /** Libellé français centralisé dans src/content/. */
  label: string;
  /** Valeur publique provenant d’une variable d’environnement. */
  value: string;
  /** Destination de l’ancre HTML directe. */
  href: string;
  /** Texte accessible explicite de l’ancre. */
  ariaLabel: string;
  /** Cible facultative de navigation, notamment pour WhatsApp. */
  target?: string;
  /** Politique de sécurité associée à une cible externe. */
  rel?: string;
};

type CircuitContactProps = {
  /** Coordonnées disponibles, préparées côté serveur. */
  channels: ContactChannel[];
  /** Libellé de la région sémantique des coordonnées. */
  regionLabel: string;
  /** Texte accessible du nœud logo central. */
  centralLabel: string;
  /** Libellé de la zone d’actions fixes sur mobile. */
  actionsLabel: string;
  /** Libellé du bouton d’appel direct. */
  phoneActionLabel: string;
  /** Libellé du bouton WhatsApp mobile. */
  whatsappActionLabel: string;
  /** Texte du bouton qui copie le téléphone. */
  copyLabel: string;
  /** Préfixe accessible du bouton de copie. */
  copyAriaPrefix: string;
  /** Confirmation visible et annoncée après une copie réussie. */
  copySuccess: string;
  /** Erreur visible si le navigateur refuse l’accès au presse-papiers. */
  copyError: string;
};

type CircuitParticleProps = {
  /** Identifiant du conteneur qui définit l’origine des translations. */
  rootId: string;
  /** Identifiant du nœud central qui sert d’origine au trajet. */
  centerId: string;
  /** Identifiant de l’élément de destination associé à la coordonnée. */
  targetId: string;
  /** État de visibilité du circuit dans la fenêtre. */
  isInView: boolean;
  /** Indique une interaction active qui renvoie rapidement le point vers le centre. */
  isActive: boolean;
  /** Décalage de départ pour séquencer les points lumineux. */
  index: number;
  /** Attend que les nœuds terminent leur entrée avant le parcours lumineux. */
  startDelay: number;
};

/**
 * Fait circuler un point lumineux le long des positions mesurées du circuit.
 *
 * @param props.rootId Conteneur qui définit l’origine des translations.
 * @param props.centerId Nœud central du circuit.
 * @param props.targetId Nœud de destination.
 * @param props.isInView État de visibilité de l’animation.
 * @param props.isActive État de survol ou de focus du nœud.
 * @param props.index Position dans la séquence des points.
 * @param props.startDelay Délai commun après la révélation du circuit.
 * @returns Une particule décorative animée uniquement par transform et opacity.
 */
function CircuitParticle({
  rootId,
  centerId,
  targetId,
  isInView,
  isActive,
  index,
  startDelay,
}: CircuitParticleProps): React.JSX.Element {
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const opacity = useMotionValue(0);

  useEffect(() => {
    const root = document.getElementById(rootId);
    const center = document.getElementById(centerId);
    const target = document.getElementById(targetId);

    if (!isInView || !root || !center || !target) {
      opacity.set(0);
      return;
    }

    const measurePath = (): Array<{ x: number; y: number }> => {
      const bounds = root.getBoundingClientRect();
      const centerBounds = center.getBoundingClientRect();
      const targetBounds = target.getBoundingClientRect();
      const origin = {
        x: centerBounds.left + centerBounds.width / 2 - bounds.left,
        y: centerBounds.top + centerBounds.height / 2 - bounds.top,
      };
      const destination = {
        x: targetBounds.left + targetBounds.width / 2 - bounds.left,
        y: targetBounds.top + targetBounds.height / 2 - bounds.top,
      };

      if (window.matchMedia("(max-width: 767px)").matches) {
        return [origin, { x: origin.x, y: destination.y }, destination];
      }

      const bendX = (origin.x + destination.x) / 2;
      return [
        origin,
        { x: bendX, y: origin.y },
        { x: bendX, y: destination.y },
        destination,
      ];
    };

    let controls: Array<{ stop: () => void }> = [];
    const startAnimation = (): void => {
      controls.forEach((control) => control.stop());
      const path = measurePath();
      const points = isActive ? [...path].reverse() : path;
      x.set(points[0].x);
      y.set(points[0].y);
      const duration = isActive
        ? motionDurations.contactParticleActive
        : motionDurations.contactParticleLoop;
      const repeat = isActive ? 0 : Infinity;
      const delay = isActive ? 0 : startDelay + index * motionOffsets.nodeDelay;
      controls = [
        animate(
          x,
          points.map((point) => point.x),
          {
            duration,
            ease: "linear",
            delay,
            repeat,
            repeatDelay: isActive ? 0 : motionDurations.contactParticlePause,
          },
        ),
        animate(
          y,
          points.map((point) => point.y),
          {
            duration,
            ease: "linear",
            delay,
            repeat,
            repeatDelay: isActive ? 0 : motionDurations.contactParticlePause,
          },
        ),
        animate(opacity, isActive ? [0.2, 1, 0] : [0, 0.9, 0.65, 0], {
          duration,
          delay,
          repeat,
          repeatDelay: isActive ? 0 : motionDurations.contactParticlePause,
          ease: "easeInOut",
        }),
      ];
    };

    startAnimation();
    const resizeObserver = new ResizeObserver(startAnimation);

    resizeObserver.observe(root);
    resizeObserver.observe(center);
    resizeObserver.observe(target);

    return () => {
      resizeObserver.disconnect();
      controls.forEach((control) => control.stop());
    };
  }, [
    centerId,
    index,
    isActive,
    isInView,
    opacity,
    rootId,
    startDelay,
    targetId,
    x,
    y,
  ]);

  return (
    <motion.span
      aria-hidden="true"
      className="contact-circuit-particle"
      style={{ x, y, opacity }}
    />
  );
}

/**
 * Affiche une coordonnée en nœud et fournit l’icône Lucide correspondante.
 *
 * @param id Type de coordonnée du nœud.
 * @returns L’icône décorative qui accompagne son libellé.
 */
function ChannelIcon({ id }: { id: ContactChannelId }): React.JSX.Element {
  const iconClassName = "size-5 shrink-0 text-brand-blue";

  switch (id) {
    case "phone":
      return <Phone aria-hidden="true" className={iconClassName} />;
    case "whatsapp":
      return <MessageCircle aria-hidden="true" className={iconClassName} />;
    case "email":
      return <Mail aria-hidden="true" className={iconClassName} />;
    case "address":
      return <MapPin aria-hidden="true" className={iconClassName} />;
  }
}

/**
 * Rend le circuit de contact, ses liens directs et les actions mobiles.
 *
 * @param props.channels Coordonnées publiques non vides.
 * @param props.regionLabel Nom de la région sémantique du circuit.
 * @param props.centralLabel Libellé accessible du logo central.
 * @param props.actionsLabel Libellé de navigation des actions mobiles.
 * @param props.phoneActionLabel Texte du lien téléphonique mobile.
 * @param props.whatsappActionLabel Texte du lien WhatsApp mobile.
 * @param props.copyLabel Texte visible du bouton de copie.
 * @param props.copyAriaPrefix Préfixe accessible du bouton de copie.
 * @param props.copySuccess Message d’état après copie.
 * @param props.copyError Message d’état en cas de refus du presse-papiers.
 * @returns Le circuit complet en mouvement ou un tracé statique accessible.
 */
export function CircuitContact({
  channels,
  regionLabel,
  centralLabel,
  actionsLabel,
  phoneActionLabel,
  whatsappActionLabel,
  copyLabel,
  copyAriaPrefix,
  copySuccess,
  copyError,
}: CircuitContactProps): React.JSX.Element {
  const rootRef = useRef<HTMLElement>(null);
  const isInView = useInView(rootRef, { once: true, amount: 0.12 });
  const rootId = "contact-circuit";
  const centerId = `${rootId}-center`;
  const isHydrated = useHydrated();
  const reducedMotion = useReducedMotion();
  const hasMotion = isHydrated && !reducedMotion;
  const isAnimated = hasMotion && isInView;
  const [activeChannel, setActiveChannel] = useState<ContactChannelId | null>(
    null,
  );
  const [copyState, setCopyState] = useState<"idle" | "copied" | "error">(
    "idle",
  );
  const feedbackTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const phone = channels.find((channel) => channel.id === "phone");
  const whatsapp = channels.find((channel) => channel.id === "whatsapp");

  useEffect(
    () => () => {
      if (feedbackTimer.current) {
        clearTimeout(feedbackTimer.current);
      }
    },
    [],
  );

  const showCopyFeedback = (state: "copied" | "error"): void => {
    if (feedbackTimer.current) {
      clearTimeout(feedbackTimer.current);
    }
    setCopyState(state);
    feedbackTimer.current = setTimeout(() => setCopyState("idle"), 3000);
  };

  const copyPhone = async (): Promise<void> => {
    if (!phone || !navigator.clipboard) {
      showCopyFeedback("error");
      return;
    }

    try {
      await navigator.clipboard.writeText(phone.value);
      showCopyFeedback("copied");
    } catch {
      showCopyFeedback("error");
    }
  };

  return (
    <>
      <address
        id={rootId}
        ref={rootRef}
        aria-label={regionLabel}
        className="contact-circuit not-italic"
      >
        <svg
          aria-hidden="true"
          viewBox="0 0 1000 420"
          preserveAspectRatio="none"
          className="contact-circuit-desktop-traces"
        >
          {channels.map((channel, index) => (
            <motion.path
              key={channel.id}
              d={desktopTracePath(channel.id)}
              fill="none"
              stroke="#38BDF8"
              strokeWidth="2"
              strokeLinecap="round"
              className={
                activeChannel === channel.id ? "contact-trace-active" : ""
              }
              initial={hasMotion ? { pathLength: 0 } : false}
              animate={{
                pathLength: hasMotion && !isInView ? 0 : 1,
                opacity:
                  activeChannel === null || activeChannel === channel.id
                    ? 1
                    : 0.44,
              }}
              transition={{
                duration: motionDurations.pathDraw,
                delay: motionDurations.pulse + index * motionOffsets.nodeDelay,
                ease: "easeInOut",
              }}
            />
          ))}
        </svg>

        <div
          id={centerId}
          role="img"
          aria-label={centralLabel}
          className={`contact-central-node glass-button glass-button--dark ${
            isAnimated ? "contact-central-node--active" : ""
          }`}
        >
          <Image
            src="/logos/04_icone_couleur.svg"
            alt=""
            aria-hidden="true"
            width={44}
            height={44}
            className="size-11"
          />
        </div>

        <svg
          aria-hidden="true"
          viewBox="0 0 48 16"
          className="contact-circuit-mobile-stem"
        >
          <motion.path
            d="M24 0V16"
            fill="none"
            stroke="#38BDF8"
            strokeWidth="2"
            strokeLinecap="round"
            initial={hasMotion ? { pathLength: 0 } : false}
            animate={{ pathLength: hasMotion && !isInView ? 0 : 1 }}
            transition={{
              duration: motionDurations.pathDraw,
              delay: motionDurations.pulse,
              ease: "easeInOut",
            }}
          />
        </svg>

        <ul className="contact-channel-list">
          <li aria-hidden="true" className="contact-mobile-trunk-item">
            <svg
              viewBox="0 0 48 100"
              preserveAspectRatio="none"
              className="contact-circuit-mobile-trunk"
            >
              <motion.path
                d="M24 0V100"
                fill="none"
                stroke="#38BDF8"
                strokeWidth="2"
                strokeLinecap="round"
                initial={hasMotion ? { pathLength: 0 } : false}
                animate={{ pathLength: hasMotion && !isInView ? 0 : 1 }}
                transition={{
                  duration: motionDurations.pathDraw,
                  delay: motionDurations.pulse,
                  ease: "easeInOut",
                }}
              />
            </svg>
          </li>

          {channels.map((channel, index) => {
            return (
              <motion.li
                key={channel.id}
                id={`${rootId}-${channel.id}`}
                className={`contact-channel contact-channel--${channel.id}`}
                initial={hasMotion ? { opacity: 0, scale: 0.94 } : false}
                animate={isAnimated ? { opacity: 1, scale: 1 } : undefined}
                transition={{
                  ...motionSprings.node,
                  delay:
                    motionDurations.pulse +
                    motionDurations.pathDraw +
                    index * motionOffsets.nodeDelay,
                }}
                onPointerEnter={() => setActiveChannel(channel.id)}
                onPointerLeave={() => setActiveChannel(null)}
                onFocus={() => setActiveChannel(channel.id)}
                onBlur={() => setActiveChannel(null)}
              >
                <svg
                  aria-hidden="true"
                  viewBox="0 0 48 100"
                  preserveAspectRatio="none"
                  className="contact-circuit-mobile-branch"
                >
                  <motion.path
                    d="M24 50H48"
                    fill="none"
                    stroke="#38BDF8"
                    strokeWidth="2"
                    strokeLinecap="round"
                    initial={hasMotion ? { pathLength: 0 } : false}
                    animate={{
                      pathLength: hasMotion && !isInView ? 0 : 1,
                      opacity:
                        activeChannel === null || activeChannel === channel.id
                          ? 1
                          : 0.4,
                    }}
                    transition={{
                      duration: motionDurations.pathDraw,
                      delay:
                        motionDurations.pulse + index * motionOffsets.nodeDelay,
                      ease: "easeInOut",
                    }}
                  />
                </svg>
                <Button
                  href={channel.href}
                  target={channel.target}
                  rel={channel.rel}
                  tone="secondary"
                  size="card"
                  aria-label={channel.ariaLabel}
                  className="contact-channel-link"
                >
                  <ChannelIcon id={channel.id} />
                  <span className="contact-channel-label">{channel.label}</span>
                  {" "}
                  <span
                    className={`contact-channel-value ${
                      channel.id === "phone" ? "font-mono" : ""
                    }`}
                  >
                    {channel.value}
                  </span>
                </Button>
                {channel.id === "phone" ? (
                  <Button
                    type="button"
                    tone="secondary"
                    size="compact"
                    onClick={copyPhone}
                    aria-label={`${copyAriaPrefix} ${channel.value}`}
                    className="contact-copy-button"
                  >
                    {copyState === "copied" ? (
                      <Check aria-hidden="true" className="size-4" />
                    ) : (
                      <Copy aria-hidden="true" className="size-4" />
                    )}
                    {copyLabel}
                  </Button>
                ) : null}
                {channel.id === "phone" ? (
                  <span
                    role="status"
                    aria-live="polite"
                    className={`contact-copy-feedback ${
                      copyState === "idle" ? "contact-copy-feedback--empty" : ""
                    }`}
                  >
                    {copyState === "copied"
                      ? copySuccess
                      : copyState === "error"
                        ? copyError
                        : ""}
                  </span>
                ) : null}
              </motion.li>
            );
          })}
        </ul>

        {isAnimated
          ? channels.map((channel, index) => {
              return (
                <CircuitParticle
                  key={`particle-${channel.id}`}
                  rootId={rootId}
                  centerId={centerId}
                  targetId={`${rootId}-${channel.id}`}
                  isInView={isInView}
                  isActive={activeChannel === channel.id}
                  index={index}
                  startDelay={
                    motionDurations.pulse +
                    motionDurations.pathDraw +
                    channels.length * motionOffsets.nodeDelay
                  }
                />
              );
            })
          : null}
      </address>

      {phone || whatsapp ? (
        <nav aria-label={actionsLabel} className="contact-mobile-actions">
          {phone ? (
            <Button
              href={phone.href}
              tone="primary"
              size="compact"
              aria-label={phone.ariaLabel}
            >
              <Phone aria-hidden="true" className="size-4" />
              {phoneActionLabel}
            </Button>
          ) : null}
          {whatsapp ? (
            <Button
              href={whatsapp.href}
              target={whatsapp.target}
              rel={whatsapp.rel}
              tone="primary"
              size="compact"
              aria-label={whatsapp.ariaLabel}
            >
              <MessageCircle aria-hidden="true" className="size-4" />
              {whatsappActionLabel}
            </Button>
          ) : null}
        </nav>
      ) : null}
    </>
  );
}

/**
 * Sélectionne le tracé SVG reliant le centre à une position fixe de grille.
 *
 * @param id Type de coordonnée à relier au nœud central.
 * @returns Le chemin SVG orthogonal de la coordonnée.
 */
function desktopTracePath(id: ContactChannelId): string {
  switch (id) {
    case "phone":
      return "M500 210H330V100H170";
    case "whatsapp":
      return "M500 210H670V100H830";
    case "email":
      return "M500 210H330V320H170";
    case "address":
      return "M500 210H670V320H830";
  }
}
