import type { Lang } from "@/lib/content";

// Architecture sketches drawn only from what the CV states for each project.
// Colours come from the theme variables, so they follow light/dark mode.

function Box({ x, y, w, h, label, sub, strong }: { x: number; y: number; w: number; h: number; label: string; sub?: string; strong?: boolean }) {
  return (
    <g>
      <rect x={x} y={y} width={w} height={h} rx={6} className={strong ? "fill-ink" : "fill-surface stroke-line"} strokeWidth={1.5} />
      <text x={x + w / 2} y={y + (sub ? h / 2 - 3 : h / 2 + 5)} textAnchor="middle" className={`text-[15px] font-bold ${strong ? "fill-page" : "fill-ink"}`}>
        {label}
      </text>
      {sub && (
        <text x={x + w / 2} y={y + h / 2 + 14} textAnchor="middle" className={`font-mono text-[11.5px] ${strong ? "fill-page/75" : "fill-muted"}`}>
          {sub}
        </text>
      )}
    </g>
  );
}

function Zone({ x, y, w, h, label, bottom }: { x: number; y: number; w: number; h: number; label: string; bottom?: boolean }) {
  return (
    <g>
      <rect x={x} y={y} width={w} height={h} rx={14} className="fill-glass/8 stroke-glass" strokeWidth={1.25} strokeDasharray="5 5" />
      <text x={x + 14} y={bottom ? y + h - 8 : y + 22} className="fill-glass text-[13px] font-bold">
        {label}
      </text>
    </g>
  );
}

const Wire = ({ d }: { d: string }) => <path d={d} className="fill-none stroke-glass" strokeWidth={1.5} markerEnd="url(#arrow)" />;

function Frame({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <svg viewBox="0 0 640 330" role="img" aria-label={title} className="h-auto w-full font-sans">
      {children}
    </svg>
  );
}

export function HybridDiagram({ lang }: { lang: Lang }) {
  const fr = lang === "fr";
  return (
    <Frame title={fr ? "Schéma : infrastructure hybride Azure et on-premise" : "Diagram: hybrid Azure and on-premise infrastructure"}>
      <Box x={200} y={14} w={240} h={46} label="Infrastructure as Code" sub="Terraform · Ansible" strong />
      <Zone x={20} y={92} w={230} h={130} label="On-premise" />
      <Box x={40} y={128} w={190} h={46} label={fr ? "Serveurs" : "Servers"} sub="Linux" />
      <Zone x={390} y={92} w={230} h={130} label="Azure" />
      <Box x={410} y={128} w={58} h={46} label="VM" />
      <Box x={476} y={128} w={64} h={46} label={fr ? "Réseau" : "Network"} />
      <Box x={548} y={128} w={52} h={46} label="IAM" />
      <path d="M250 157H390" className="stroke-signal" strokeWidth={2} strokeDasharray="4 4" />
      <text x={320} y={148} textAnchor="middle" className="fill-signal text-[11px] font-bold">
        {fr ? "hybride" : "hybrid"}
      </text>
      <Wire d="M260 60C200 70 150 80 140 90" />
      <Wire d="M380 60C440 70 500 80 505 90" />
      <Box x={20} y={262} w={272} h={50} label="CI/CD" sub="Jenkins · GitHub Actions · SonarQube" />
      <Box x={306} y={262} w={140} h={50} label="SIEM" sub="Wazuh" />
      <Box x={460} y={262} w={160} h={50} label={fr ? "Observabilité" : "Observability"} sub={fr ? "supervision prod" : "prod monitoring"} />
      <Wire d="M145 262V226" />
      <Wire d="M505 226V258" />
      <Wire d="M240 222C280 240 330 245 345 258" />
      <Wire d="M410 222C390 240 375 248 380 258" />
    </Frame>
  );
}

export function MicroservicesDiagram({ lang }: { lang: Lang }) {
  const fr = lang === "fr";
  return (
    <Frame title={fr ? "Schéma : cloud hybride Azure / OpenStack avec microservices sur Kubernetes" : "Diagram: Azure / OpenStack hybrid cloud with microservices on Kubernetes"}>
      <Box x={20} y={14} w={180} h={46} label="CI/CD" sub="Jenkins · GitHub Actions" />
      <Box x={230} y={14} w={180} h={46} label="IaC" sub="Terraform · Ansible" strong />
      <Box x={440} y={14} w={180} h={46} label={fr ? "Supervision" : "Monitoring"} sub="Prometheus · Grafana" />
      <Zone x={20} y={92} w={600} h={222} label={fr ? "Cloud hybride Azure / OpenStack — IAM, réseau, segmentation" : "Azure / OpenStack hybrid cloud — IAM, networking, segmentation"} bottom />
      <rect x={44} y={112} width={552} height={170} rx={10} className="fill-surface stroke-line" strokeWidth={1.5} />
      <text x={60} y={136} className="fill-ink text-[13px] font-bold">
        Kubernetes · Docker
      </text>
      <Box x={64} y={160} w={150} h={50} label="Frontend" sub="Angular" />
      <Box x={245} y={160} w={150} h={50} label="API" sub="Spring Boot" />
      <Box x={426} y={160} w={150} h={50} label={fr ? "Données" : "Data"} sub="MySQL" />
      <Wire d="M214 185H241" />
      <Wire d="M395 185H422" />
      <text x={320} y={250} textAnchor="middle" className="fill-muted text-[12px]">
        {fr ? "microservices conteneurisés" : "containerised microservices"}
      </text>
      <Wire d="M110 60V108" />
      <Wire d="M320 60V108" />
      <Wire d="M530 112V64" />
    </Frame>
  );
}

// Defined once per page and shared by every diagram (avoids duplicate ids).
export function DiagramDefs() {
  return (
    <svg aria-hidden width="0" height="0" className="absolute">
      <defs>
        <marker id="arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path d="M0 0L10 5L0 10z" className="fill-glass" />
        </marker>
      </defs>
    </svg>
  );
}
