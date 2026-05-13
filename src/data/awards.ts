import type { Award } from "@/types";

const a = (id: number, companySlug: string, title: string, category: string, year: number, description: string): Award => ({
  id: `aw-${id}`,
  companySlug,
  title,
  category,
  year,
  description
});

export const awards: Award[] = [
  a(1, "nile-quantum", "Global Excellence Crown", "AI Finance", 2026, "Premier recognition for next-gen AI banking orchestration."),
  a(2, "nile-quantum", "Platform Security Honor", "Cyber Resilience", 2024, "Awarded for zero-trust financial architecture."),
  a(3, "cairo-grid", "Sustainable Infrastructure Medal", "Energy", 2026, "Recognized for resilient smart-grid balancing."),
  a(4, "pharaoh-biolabs", "Emerging Diagnostics Prize", "Biotech", 2025, "Improved precision diagnostics outcomes."),
  a(5, "apex-dynamics", "Automation Vanguard", "Robotics", 2026, "Scaled enterprise robotics with high reliability."),
  a(6, "blue-orbit", "Space Data Pioneer", "Aerospace", 2026, "Advanced low-latency telemetry intelligence."),
  a(7, "verdant-labs", "Green Impact Honor", "Climate Tech", 2024, "Reduced emissions through predictive optimization."),
  a(8, "rhein-systems", "Industry 4.0 Crown", "Manufacturing", 2026, "Set benchmark in adaptive factory orchestration."),
  a(9, "helix-europa", "Medical Imaging Leader", "HealthTech", 2025, "AI-assisted radiology performance improvements."),
  a(10, "albion-secure", "Defense-Grade Security Gold", "Cybersecurity", 2026, "Protected critical systems at national scale."),
  a(11, "thames-quantum", "Optimization Excellence", "Deep Tech", 2026, "Practical quantum optimization for logistics."),
  a(12, "northlight-studio", "Digital Craft Recognition", "Creative Tech", 2024, "Immersive global campaign execution."),
  a(13, "riyadh-nexus", "Smart City Visionary", "Urban Tech", 2026, "Integrated digital twin infrastructure deployment."),
  a(14, "desert-compute", "Sovereign Cloud Achievement", "Cloud", 2025, "High-efficiency sovereign compute operations."),
  a(15, "emirates-vision", "Public Service Digital Leader", "GovTech", 2026, "Transformed digital citizen service journeys."),
  a(16, "gulf-ledger", "Trust Innovation Award", "Blockchain", 2024, "Enterprise-grade ledger modernization."),
  a(17, "sakura-robotics", "Global Robotics Grand Prize", "Robotics", 2026, "Global leadership in assistive automation."),
  a(18, "tokyo-photon", "Photonics Innovation Trophy", "Semiconductors", 2026, "Breakthrough low-energy optical systems."),
  a(19, "zenith-mobility", "Urban Mobility Impact", "Mobility", 2025, "Improved autonomy outcomes in city transit."),
  a(20, "lumiere-ai", "Creative Intelligence Award", "Creative AI", 2026, "Enterprise-grade multilingual creative systems."),
  a(21, "gaia-marine", "Blue Planet Stewardship", "Sustainability", 2025, "Marine ecosystem recovery intelligence."),
  a(22, "apex-dynamics", "Enterprise Motion Award", "AI Operations", 2023, "Expanded autonomous logistics internationally."),
  a(23, "sakura-robotics", "Human-Centered Design Medal", "Assistive Tech", 2024, "Built trusted interactions in service robotics."),
  a(24, "lumiere-ai", "Brand Transformation Medal", "Marketing Tech", 2024, "Large-scale compliant creative acceleration.")
];