
import { Link,useSearchParams,useNavigate } from 'react-router-dom';
import { useState } from 'react';

export default function Header() {
  let [q,setQ]=useState("All")
  let [language,setLanguage]=useState("hi")
  let [inputSearch,setInputSearch]=useState("")

  let [searchParams]=useSearchParams()
  let navigate=useNavigate()

  function postSearch(e){
 e.preventDefault();
 navigate(`/?q=${inputSearch}&language=${language}`)
 setInputSearch("")
  }

  useState(()=>{
    setQ(searchParams.get("q")??"All")
    setLanguage(searchParams.get("language")??"hi")
  },[searchParams])
  return (
    <nav className="navbar navbar-expand-lg bg-body-tertiary">
  <div className="container-fluid">
    <Link className="navbar-brand" to={`/?q=All&language=${language}`}>Navbar</Link>
    <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarSupportedContent" aria-controls="navbarSupportedContent" aria-expanded="false" aria-label="Toggle navigation">
      <span className="navbar-toggler-icon"></span>
    </button>
    <div className="collapse navbar-collapse" id="navbarSupportedContent">
      <ul className="navbar-nav me-auto mb-2 mb-lg-0">
        <li className="nav-item"><Link className="nav-link active" aria-current="page" to={`/?q=All&language=${language}`}>All</Link></li>
         <li className="nav-item"><Link className="nav-link" to={`/?q=Politics&language=${language}`}>Politics</Link></li>
         <li className="nav-item"><Link className="nav-link" to={`/?q=Crime&language=${language}`}>Crime</Link></li>
         <li className="nav-item"><Link className="nav-link" to={`/?q=Education&language=${language}`}>Education</Link></li>
         <li className="nav-item"><Link className="nav-link" to={`/?q=Science&language=${language}`}>Science</Link></li>
         <li className="nav-item"><Link className="nav-link" to={`/?q=Technology&language=${language}`}>Technology</Link></li>
         <li className="nav-item"><Link className="nav-link" to={`/?q=Sports&language=${language}`}>Sports</Link></li>
         <li className="nav-item"><Link className="nav-link" to={`/?q=Cricket&language=${language}`}>Cricket</Link></li>
         <li className="nav-item"><Link className="nav-link" to={`/?q=IPL&language=${language}`}>IPL</Link></li>
         <li className="nav-item dropdown">
          <Link className="nav-link dropdown-toggle" to="#" role="button" data-bs-toggle="dropdown" aria-expanded="false">
            Other
          </Link>
          <ul className="dropdown-menu">
            <li><Link className="dropdown-item" to={`/?q=Entertainment&language=${language}`}>Entertainment</Link></li>
            <li><Link className="dropdown-item" to={`/?q=Business&language=${language}`}>Business</Link></li>
            <li><Link className="dropdown-item" to={`/?q=Economics&language=${language}`}>Economics</Link></li>
            <li><Link className="dropdown-item" to={`/?q=World&language=${language}`}>World</Link></li>
            <li><Link className="dropdown-item" to={`/?q=India&language=${language}`}>India</Link></li>
            <li><Link className="dropdown-item" to={`/?q=Shopping&language=${language}`}>Shopping</Link></li>
            <li><Link className="dropdown-item" to={`/?q=Jokes&language=${language}`}>Jokes</Link></li>
          </ul>
        </li>
        <li className="nav-item dropdown">
          <Link className="nav-link dropdown-toggle" href="#" role="button" data-bs-toggle="dropdown" aria-expanded="false">
            Languages
          </Link>
          <ul className="dropdown-menu">
            <li><Link className="dropdown-item" to={`/?q=${q}&language=en`}>English</Link></li>
            <li><Link className="dropdown-item" to={`/?q=${q}&language=hi`}>Hindi</Link></li>
          </ul>
        </li>
      </ul>
      <form className="d-flex" role="search" onSubmit={postSearch}>
        <input className="form-control me-2" type="search" placeholder="Search" aria-label="Search" onChange={(e)=>setInputSearch(e.target.value)} value={inputSearch}/>
        <button className="btn btn-outline-success" type="submit">Search</button>
      </form>
    </div>
  </div>
</nav>
  )
}
