import { Activity, ArrowRightLeft, Building2, Camera, ChartNoAxesCombined, Code2, CreditCard, Database, Factory, FileText, GraduationCap, Handshake, Headset, HeartPulse, Landmark, Layers3, ListOrdered, MonitorCog, Network, RotateCcw, Scale, Server, ShieldCheck, ShoppingBag, Users, Workflow, BriefcaseBusiness, RadioTower } from 'lucide-react'

export const photos = {
  about: { src: '/images/eboss-about.jpg', alt: 'Enterprise team collaborating around a table in a modern office' },
  network: { src: '/images/eboss-network.jpg', alt: 'Fiber-optic patch cables connected to an enterprise network rack' },
  security: { src: '/images/eboss-security.jpg', alt: 'Dark digital security matrix' },
  access: { src: '/images/eboss-access.jpg', alt: 'Modern smart security camera monitoring an entrance' },
  backup: { src: '/images/eboss-backup.jpg', alt: 'Redundant storage and server equipment in a dark data centre corridor' },
  support: { src: '/images/eboss-support.jpg', alt: 'Modern operations and support workspace with glass partitions' },
  documents: { src: '/images/eboss-documents.jpg', alt: 'Laptop displaying a clean digital analytics workspace' },
  queue: { src: '/images/eboss-queue.jpg', alt: 'Customer using a digital payment terminal in a modern service environment' },
  infrastructure: { src: '/images/eboss-infrastructure.jpg', alt: 'Enterprise servers and infrastructure in a dark data centre' },
  retail: { src: '/images/eboss-retail.jpg', alt: 'Modern retail environment with clean displays and product racks' },
  cards: { src: '/images/eboss-cards.jpg', alt: 'Close-up of a sleek matte payment card at a checkout terminal' },
}

export const navigation = [
  ['Solutions', '#solutions'], ['Services', '#services'], ['Why Us', '#why-us'], ['Industries', '#industries'], ['Contact', '#contact'],
]

export const solutions = [
  { title: 'Digital Transformation', description: 'Modernising legacy processes into connected, data-driven operations built for scale.', icon: ArrowRightLeft, visual: 'transform' },
  { title: 'Cybersecurity', description: 'Proactive protection for networks, endpoints, and data against evolving threats.', icon: ShieldCheck, visual: 'security' },
  { title: 'Enterprise Infrastructure', description: 'Servers, storage, and data centre systems sized and configured for real workloads.', icon: Server, visual: 'infrastructure' },
  { title: 'Networking & Connectivity', description: 'Cisco-based LAN and enterprise networking that keeps every site reliably connected.', icon: Network, visual: 'network' },
  { title: 'Software Development', description: 'Custom applications and systems built around how your business actually operates.', icon: Code2, visual: 'code' },
  { title: 'Business Automation', description: 'Removing manual bottlenecks with document, workflow, and process automation.', icon: Workflow, visual: 'automation' },
  { title: 'Data Protection', description: 'Backup, recovery, and continuity planning that keeps critical data recoverable.', icon: Database, visual: 'data' },
  { title: 'Customer Experience', description: 'CRM, queue management, and call centre systems that improve every interaction.', icon: Headset, visual: 'experience' },
] as const

export const services = [
  { title: 'Cisco LAN & Enterprise Networking', description: 'Structured, high-availability networks designed for multi-site operations.', icon: Network, visual: 'network', label: 'CONNECTED INFRASTRUCTURE', status: 'NETWORK OPERATIONAL', photo: photos.network },
  { title: 'CCTV & Access Control', description: 'Integrated surveillance and access systems for physical site security.', icon: Camera, visual: 'security', label: 'PHYSICAL SECURITY', status: 'PERIMETER SECURE', photo: photos.access },
  { title: 'Data Recovery & Backup', description: 'Fast, dependable recovery for critical systems and business data.', icon: RotateCcw, visual: 'data', label: 'BUSINESS CONTINUITY', status: 'RECOVERY READY', photo: photos.backup },
  { title: 'CRM & Call Centre Solutions', description: 'Unified customer engagement platforms for sales and support teams.', icon: Headset, visual: 'experience', label: 'CUSTOMER ENGAGEMENT', status: 'TEAMS CONNECTED', photo: photos.support },
  { title: 'Electronic Document Management', description: 'Digitised records with secure, searchable, and auditable access.', icon: FileText, visual: 'automation', label: 'INTELLIGENT RECORDS', status: 'DOCUMENTS INDEXED', photo: photos.documents },
  { title: 'Queue Management Systems', description: 'Smarter customer flow for branches, service centres, and public offices.', icon: ListOrdered, visual: 'experience', label: 'SMARTER CUSTOMER FLOW', status: 'QUEUE OPTIMISED', photo: photos.queue },
  { title: 'Server Supply & IT Consulting', description: 'Right-sized hardware and independent guidance on your technology roadmap.', icon: MonitorCog, visual: 'infrastructure', label: 'STRATEGIC IT CONSULTING', status: 'SYSTEMS READY', photo: photos.infrastructure },
  { title: 'Retail Analytics', description: 'Data-driven insight into footfall, sales, and in-store performance.', icon: ChartNoAxesCombined, visual: 'transform', label: 'ACTIONABLE INTELLIGENCE', status: 'INSIGHTS AVAILABLE', photo: photos.retail },
  { title: 'ATM Card Supply', description: 'Secure card issuance and supply chain services for financial institutions.', icon: CreditCard, visual: 'security', label: 'FINANCIAL ACCESS', status: 'SECURE ISSUANCE', photo: photos.cards },
] as const

export const benefits = [
  { title: 'Enterprise-Grade Security', description: 'Every deployment is built with protection and compliance in mind from day one.', icon: ShieldCheck },
  { title: 'Experienced Professionals', description: 'Certified engineers and consultants with deep enterprise IT expertise.', icon: Users },
  { title: 'End-to-End Solutions', description: 'From strategy and design through to deployment and long-term support.', icon: Layers3 },
  { title: 'Scalable Solutions', description: 'Systems designed to grow with your operations, not be replaced by them.', icon: Scale },
  { title: 'Trusted Partnerships', description: 'Long-standing relationships with leading technology manufacturers.', icon: Handshake },
  { title: 'Reliable Support', description: 'Responsive, around-the-clock support for the systems that matter most.', icon: Activity },
]

export const industries = [
  { title: 'Banking', icon: Landmark }, { title: 'Government', icon: Building2 }, { title: 'Healthcare', icon: HeartPulse }, { title: 'Retail', icon: ShoppingBag }, { title: 'Education', icon: GraduationCap }, { title: 'Telecommunications', icon: RadioTower }, { title: 'Manufacturing', icon: Factory }, { title: 'SMEs', icon: BriefcaseBusiness },
]

export const proofMetrics = [
  { value: 15, suffix: '+', label: 'Years of Delivery' },
  { value: 120, suffix: '+', label: 'Enterprise Clients' },
  { value: 8, suffix: '', label: 'Industries Served' },
  { value: 99.9, suffix: '%', label: 'Systems Uptime', decimals: 1 },
]
