import { BookOpen, Code, Home, Mail, Terminal, Database, Globe } from "lucide-react";
export const DATA = {
  name: "Alex Developer", initials: "AD", url: "https://example.com",
  description: "Developer building thoughtful digital products.",
  summary: "I enjoy designing useful, accessible software and learning new technologies.",
  avatarUrl: "/placeholder-avatar.svg",
  skills: [{name:"TypeScript",icon:Code},{name:"React",icon:Code},{name:"Web development",icon:Globe},{name:"Databases",icon:Database}],
  navbar: [{href:"/",icon:Home,label:"Home"},{href:"/blog",icon:BookOpen,label:"Blog"}],
  contact: {social:{X:{name:"Contact",url:"mailto:hello@example.com",icon:Mail,navbar:true}}},
  work: [{company:"Example Studio",title:"Frontend Developer",start:"2024",end:"Present",description:"Build accessible interfaces and collaborate on product delivery.",logoUrl:"/placeholder-company.svg",href:"#",location:"Remote"}],
  education: [{school:"Example University",degree:"Computer Science",start:"2020",end:"2024",logoUrl:"/placeholder-company.svg",href:"#"}],
  projects: [{title:"Task Planner",href:"#",dates:"2025",description:"An example of a simple planning interface.",technologies:["React","TypeScript"],image:"/placeholder-project.svg",video:"",links:[{type:"Demo",href:"#",icon:<Terminal size={14}/>}]},{title:"Dashboard",href:"#",dates:"2025",description:"A sample analytics interface with reusable visualizations.",technologies:["React","CSS"],image:"/placeholder-project-two.svg",video:"",links:[{type:"Demo",href:"#",icon:<Globe size={14}/>}] }],
} as const;
