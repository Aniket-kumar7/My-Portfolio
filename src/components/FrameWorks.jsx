import { OrbitingCircles } from "./OrbitingCircles"


export function Frameworks() {
    const skills=[
        // "auth0",
        // "bootstrap",
        "figma",
        "css3",
        // "docker",
        "javascript",
        "mongodb",
        "mysql",
        "git",
        "php",
        // "netlify",
        // "nextjs",
        // "nodejs",
        "reactjs",
        "javascript",

        "tailwindcss",
        "html5",

        // "vercel",
        "wordpress",
        "java"
        // "azure",
        // "csharp",
        // "dotnet",
        // "blazor"

    ]
  return (
    <div className="relative flex h-60 w-full flex-col items-center justify-center ">
      <OrbitingCircles iconSize={40}>
        {skills.map((skill, index) => (
            <Icon key={skill} src={`assets/logos/${skill}.svg`} alt={skill}/>
        ))}
      </OrbitingCircles>
      <OrbitingCircles iconSize={25} radius={100} reverse speed={2}>
        {skills.reverse().map((skill, index) => (
            <Icon key={skill} src={`assets/logos/${skill}.svg`} alt={skill}/>
        ))}
      </OrbitingCircles>
    </div>
  )
}

const Icon = ({ src, alt }) => (
  <img src={src} alt={alt} className="duration-200 rounded-sm hover:scale-110" />
)

 
