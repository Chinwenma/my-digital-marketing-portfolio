interface project {
  id: number;
    name: string;
    description: string;
    image: string;
    link: string;
}
export const projects: project[] = [
  {
    id: 1,
    name: "Project One",
    description: "A brief description of Project One.",
    image: "/assets/project1.jpg",
    link: "https://example.com/project1",
  },
  {
    id: 2,
    name: "Project Two",
    description: "A brief description of Project Two.",
    image: "/assets/project2.jpg",
    link: "https://example.com/project2",
  },    
    {
    id: 3,
    name: "Project Three",
    description: "A brief description of Project Three.",   
    image: "/assets/project3.jpg",
    link: "https://example.com/project3",
  },
];
