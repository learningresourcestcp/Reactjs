import { Link } from "react-router";

export default function Home(){
    return(
        <div className="vh-100 bg-secondary">
         <ul>
          <li>
            <Link to={'/home'} className="">Home</Link>
          </li>
          <li>
            <Link to={'/about'}>About</Link>
          </li>
        </ul>
        <h1>this is Home page</h1>
        <p>
        home Lorem ipsum, dolor sit amet consectetur adipisicing elit. Repellendus non optio facere, labore porro quam id ab impedit delectus unde, iusto ipsum natus, quia dignissimos rerum nostrum sed quasi dolorem.
        </p>
        </div>
    )
}