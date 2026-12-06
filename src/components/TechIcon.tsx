import {
  Activity,
  BarChart3,
  BrainCircuit,
  Compass,
  Cpu,
  Database,
  Gauge,
  Layers,
  Network,
  Radar,
  ShieldCheck,
  Sigma,
  Sparkles,
  Terminal,
  Wind,
} from 'lucide-react';
import { FaAws, FaJava } from 'react-icons/fa6';
import {
  SiApacheflink,
  SiApachekafka,
  SiApachespark,
  SiC,
  SiCplusplus,
  SiDatabricks,
  SiDocker,
  SiExpress,
  SiFastapi,
  SiFlask,
  SiGit,
  SiGithubactions,
  SiGooglegemini,
  SiGrafana,
  SiHtml5,
  SiHuggingface,
  SiJavascript,
  SiLinux,
  SiMongodb,
  SiNodedotjs,
  SiOnnx,
  SiPostgresql,
  SiPrometheus,
  SiPytest,
  SiPython,
  SiPytorch,
  SiReact,
  SiRedis,
  SiScikitlearn,
  SiTypescript,
} from 'react-icons/si';

interface TechIconProps {
  name: string;
  className?: string;
}

export function TechIcon({ name, className = 'h-3.5 w-3.5' }: TechIconProps) {
  const key = name.toLowerCase();

  if (key.includes('c++') || key.includes('c / c++')) {
    return <SiCplusplus className={`${className} text-[#38BDF8]`} />;
  }
  if (key === 'c') {
    return <SiC className={`${className} text-[#818CF8]`} />;
  }
  if (key.includes('pytorch')) {
    return <SiPytorch className={`${className} text-[#EE4C2C]`} />;
  }
  if (key.includes('python')) {
    return <SiPython className={`${className} text-[#3776AB]`} />;
  }
  if (key.includes('typescript')) {
    return <SiTypescript className={`${className} text-[#3178C6]`} />;
  }
  if (key.includes('javascript')) {
    return <SiJavascript className={`${className} text-[#F7DF1E]`} />;
  }
  if (key.includes('java') && !key.includes('javascript')) {
    return <FaJava className={`${className} text-[#EA2D2E]`} />;
  }
  if (key.includes('react')) {
    return <SiReact className={`${className} text-[#61DAFB]`} />;
  }
  if (key.includes('node')) {
    return <SiNodedotjs className={`${className} text-[#5FA04E]`} />;
  }
  if (key.includes('express')) {
    return <SiExpress className={`${className} text-[var(--text-heading)]`} />;
  }
  if (key.includes('fastapi')) {
    return <SiFastapi className={`${className} text-[#009688]`} />;
  }
  if (key.includes('flask')) {
    return <SiFlask className={`${className} text-[var(--text-heading)]`} />;
  }
  if (key.includes('mongodb')) {
    return <SiMongodb className={`${className} text-[#47A248]`} />;
  }
  if (key.includes('redis')) {
    return <SiRedis className={`${className} text-[#FF4438]`} />;
  }
  if (key.includes('kafka')) {
    return <SiApachekafka className={`${className} text-[var(--text-heading)]`} />;
  }
  if (key.includes('flink')) {
    return <SiApacheflink className={`${className} text-[#E6526F]`} />;
  }
  if (key.includes('databricks')) {
    return <SiDatabricks className={`${className} text-[#FF3621]`} />;
  }
  if (key.includes('pyspark') || key.includes('spark')) {
    return <SiApachespark className={`${className} text-[#E25A1C]`} />;
  }
  if (key.includes('sql')) {
    return <SiPostgresql className={`${className} text-[#4169E1]`} />;
  }
  if (key.includes('aws')) {
    return <FaAws className={`${className} text-[#FF9900]`} />;
  }
  if (key.includes('docker')) {
    return <SiDocker className={`${className} text-[#2496ED]`} />;
  }
  if (key.includes('onnx')) {
    return <SiOnnx className={`${className} text-[#005CED]`} />;
  }
  if (key.includes('github actions')) {
    return <SiGithubactions className={`${className} text-[#2088FF]`} />;
  }
  if (key === 'git' || key.includes('git /')) {
    return <SiGit className={`${className} text-[#F05032]`} />;
  }
  if (key.includes('pytest')) {
    return <SiPytest className={`${className} text-[#0A9EDC]`} />;
  }
  if (key.includes('prometheus')) {
    return <SiPrometheus className={`${className} text-[#E6522C]`} />;
  }
  if (key.includes('grafana')) {
    return <SiGrafana className={`${className} text-[#F46800]`} />;
  }
  if (key.includes('linux')) {
    return <SiLinux className={`${className} text-[#FCC624]`} />;
  }
  if (key.includes('html5') || key.includes('canvas')) {
    return <SiHtml5 className={`${className} text-[#E34F26]`} />;
  }
  if (key.includes('bert') || key.includes('hugging')) {
    return <SiHuggingface className={`${className} text-[#FFD21E]`} />;
  }
  if (key.includes('gemini')) {
    return <SiGooglegemini className={`${className} text-[#8E75B2]`} />;
  }
  if (key.includes('random forest') || key.includes('scikit')) {
    return <SiScikitlearn className={`${className} text-[#F7931E]`} />;
  }
  if (key.includes('xgboost')) {
    return <BarChart3 className={`${className} text-[#38BDF8]`} />;
  }
  if (key.includes('shap') || key.includes('evidently')) {
    return <Activity className={`${className} text-[#2DD4BF]`} />;
  }
  if (key.includes('botorch') || key.includes('gpytorch')) {
    return <Sparkles className={`${className} text-[#818CF8]`} />;
  }
  if (key.includes('ode') || key.includes('flow matching') || key.includes('ot-cfm')) {
    return <Sigma className={`${className} text-[#38BDF8]`} />;
  }
  if (key.includes('performative') || key.includes('stochastic') || key.includes('zero-order')) {
    return <Network className={`${className} text-[#818CF8]`} />;
  }
  if (key.includes('dempster') || key.includes('cross-modal') || key.includes('lwir')) {
    return <Radar className={`${className} text-[#2DD4BF]`} />;
  }
  if (key.includes('prandtl') || key.includes('aero')) {
    return <Wind className={`${className} text-[#38BDF8]`} />;
  }
  if (key.includes('hmac') || key.includes('jwt')) {
    return <ShieldCheck className={`${className} text-[#10B981]`} />;
  }
  if (key.includes('star schema') || key.includes('medallion')) {
    return <Database className={`${className} text-[#818CF8]`} />;
  }
  if (key.includes('geojson')) {
    return <Compass className={`${className} text-[#10B981]`} />;
  }
  if (key.includes('ring-buffer') || key.includes('grpc')) {
    return <Gauge className={`${className} text-[#10B981]`} />;
  }
  if (key.includes('optuna')) {
    return <BrainCircuit className={`${className} text-[#38BDF8]`} />;
  }
  if (key.includes('ml') || key.includes('ai')) {
    return <Cpu className={`${className} text-[#38BDF8]`} />;
  }
  if (key.includes('rest')) {
    return <Terminal className={`${className} text-[#2DD4BF]`} />;
  }
  return <Layers className={`${className} text-[var(--accent-cerulean)]`} />;
}
