import { Link, useNavigate } from "react-router";

export default function About(){

  const navigate = useNavigate();

    return(
        <div className="vh-100 bg-light">
         <ul>
          <li>
            <Link to={'/home'} className="">Home</Link>
          </li>
          <li>
            <Link to={'/about'}>About</Link>
          </li>
        </ul>
        <h1>this is About page</h1>
        <p>
        About Lorem ipsum, dolor sit amet consectetur adipisicing elit. Repellendus non optio facere, labore porro quam id ab impedit delectus unde, iusto ipsum natus, quia dignissimos rerum nostrum sed quasi dolorem.
        </p>

        <button
          className="btn btn-primary btn-sm"
         onClick={()=>{
          navigate('/')
        }}>Navigate to Todo Application</button>
        </div>
    )
}