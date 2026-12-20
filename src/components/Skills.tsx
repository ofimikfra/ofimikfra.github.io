const specialties = [
      "Full-Stack Development",
      "AI/ML Development",
      "DevOps",
      "Networking",
      "Cybersecurity Analysis",
      "QA Testing",
      "UX/UI Design",
];

export default function Skills() {
      return (
            <div className="flex flex-wrap gap-4 mt-20 justify-center">
                  {specialties.map((specialty) => (
                        <span key={specialty} className="pixel-border whitespace-nowrap text-xl">
                              {specialty}
                        </span>
                  ))}
            </div>
      );
}
