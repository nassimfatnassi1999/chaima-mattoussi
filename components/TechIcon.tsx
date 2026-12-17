import {
  siAngular, siAnsible, siApache, siCplusplus, siDocker, siDotnet, siElasticstack, siGithubactions, siGitlab,
  siGit, siGnubash, siGrafana, siJavascript, siJenkins, siKubernetes, siLaravel, siLinux, siMysql, siNginx,
  siOpenjdk, siOpenstack, siPhp, siPrometheus, siPython, siSonarqubeserver, siSpringboot, siTerraform,
  siVirtualbox, siVmware,
} from "simple-icons";
import { Cloud, Database, KeyRound, Monitor, Radar, ServerCog, ShieldCheck, Workflow } from "lucide-react";

// Brand marks where simple-icons ships one; a neutral Lucide glyph otherwise
// (Azure, AWS, Windows, SQL Server marks are not redistributable there).
const brand: Record<string, { path: string }> = {
  Angular: siAngular, Ansible: siAnsible, Apache: siApache, "C/C++": siCplusplus, Docker: siDocker, ".NET": siDotnet,
  "VB.NET": siDotnet, "ELK Stack": siElasticstack, "GitHub Actions": siGithubactions, "GitLab CI": siGitlab, Git: siGit,
  Bash: siGnubash, Grafana: siGrafana, JavaScript: siJavascript, Jenkins: siJenkins, Kubernetes: siKubernetes,
  Laravel: siLaravel, Linux: siLinux, Unix: siLinux, MySQL: siMysql, Nginx: siNginx, "Apache / Nginx": siNginx, Java: siOpenjdk,
  OpenStack: siOpenstack, PHP: siPhp, Prometheus: siPrometheus, Python: siPython, SonarQube: siSonarqubeserver,
  "Spring Boot": siSpringboot, Terraform: siTerraform, VirtualBox: siVirtualbox, VMware: siVmware,
};

const fallback: Record<string, typeof Cloud> = {
  Azure: Cloud, AWS: Cloud, CloudFormation: Cloud, Windows: Monitor, IAM: KeyRound, Wazuh: Radar,
  Zabbix: Radar, "SQL Server": Database, SQL: Database, PowerDesigner: Database, REST: Workflow, "REST APIs": Workflow,
};

export function TechIcon({ name, className = "size-4" }: { name: string; className?: string }) {
  const icon = brand[name];
  if (icon)
    return (
      <svg viewBox="0 0 24 24" aria-hidden className={className} fill="currentColor">
        <path d={icon.path} />
      </svg>
    );
  const Glyph = fallback[name] ?? (/(durc|hard|vuln|sécu|secur)/i.test(name) ? ShieldCheck : /(BDD|database)/i.test(name) ? Database : ServerCog);
  return <Glyph aria-hidden className={className} strokeWidth={1.75} />;
}

export function Chip({ name }: { name: string }) {
  return (
    <li className="inline-flex items-center gap-1.5 rounded-full border border-line bg-surface px-2.5 py-1 font-mono text-[0.8125rem] leading-none text-ink">
      <TechIcon name={name} className="size-3.5 shrink-0 text-muted" />
      {name}
    </li>
  );
}
