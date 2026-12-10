export default function ListRender2() {
  const users = [
    {
      username: "Rahul",
      email: "rahul@react.com",
      about: "im a MERN Stack Developer",
      contact: 9494392913,
    },
    {
      username: "Priya",
      email: "priya@nextjs.dev",
      about: "Frontend Developer specializing in Next.js and Tailwind CSS",
      contact: 9825147890,
    },
    {
      username: "Amit",
      email: "amit@node.io",
      about: "Backend Engineer building scalable REST APIs",
      contact: 9712345678,
    },
    {
      username: "Sneha",
      email: "sneha@uiux.com",
      about: "UI/UX Designer turning Figma wireframes into clean web apps",
      contact: 9909876543,
    },
    {
      username: "Vikram",
      email: "vikram@mongodb.org",
      about: "Full Stack Developer passionate about database optimization",
      contact: 9426512345,
    },
    {
      username: "Anjali",
      email: "anjali@jsdev.in",
      about: "JavaScript enthusiast and open-source contributor",
      contact: 9879011223,
    },
    {
      username: "Rohan",
      email: "rohan@cloudops.co",
      about: "DevOps Engineer automating deployments on Vercel and AWS",
      contact: 9601298765,
    },
    {
      username: "Neha",
      email: "neha@reactnative.app",
      about: "Mobile App Developer building cross-platform apps",
      contact: 9558123490,
    },
    {
      username: "Karan",
      email: "karan@typescript.dev",
      about: "Software Engineer focused on type-safe full-stack architectures",
      contact: 9327456123,
    },
    {
      username: "Pooja",
      email: "pooja@websec.io",
      about: "Web Developer prioritizing application security and performance",
      contact: 9106789012,
    },
  ];

  return (
    <div className="vh-100 w-100 d-flex flex-wrap gap-4 justify-content-center py-4">
      {users.map((user, index) => {
        return (
          <div key={index} className="card w-25 h-50">
            <div className="card-header">{user.username}</div>
            <div className="card-body">
              <h4>{user.email}</h4>
              <p>{user.about}</p>
            </div>
            <div className="card-footer">{user.contact}</div>
          </div>
        );
      })}
    </div>
  );
}
