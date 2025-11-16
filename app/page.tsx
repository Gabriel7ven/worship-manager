import Image from "next/image";
// import clsx from 'clsx';
import { lusitana } from '@/app/ui/fonts'
import { inter } from '@/app/ui/fonts'
import { Button } from '@/app/ui/button'
import { Header } from '@/app/ui/header';
import { montserrat } from '@/app/ui/fonts';
import { playfairDisplay } from "@/app/ui/fonts";

function Cards() {
  return (
    <div className="cards-container" role="list" aria-label="Recursos disponíveis">
      <article className="card" role="listitem">
        <div className="card-icon" aria-hidden="true">
          <i className="fa-regular fa-2xl fa-calendar-days"></i>
        </div>
        <h3 className="card-title">Cronogramas</h3>
        <p className="card-description">
          Crie e organize cronogramas de cultos com data, hora e tipo de evento
        </p>
      </article>

      <article className="card" role="listitem">
        <div className="card-icon" aria-hidden="true">
          <i className="fa-solid fa-2xl fa-users"></i>
        </div>
        <h3 className="card-title">Participantes</h3>
        <p className="card-description">
          Gerencie os componentes da sua equipe com a facilidade que você necessita
        </p>
      </article>

      <article className="card" role="listitem">
        <div className="card-icon" aria-hidden="true">
          <i className="fa-solid fa-2xl fa-music"></i>
        </div>
        <h3 className="card-title">Músicas</h3>
        <p className="card-description">
          Cadastre músicas e monte setlists para cada momento do culto
        </p>
      </article>
    </div>
  );
}

// let foo = document.querySelector('footer').parentElement
// console.log(foo)

function Footer() {
  return (
    <footer role="contentinfo">
      <p>&copy; 2025 Sistema de Gerenciamento de Cultos. Todos os direitos reservados.</p>
    </footer>
  )
}

// function NavBar(){
//   return (
//     <>
//       <nav>
//         <ul>
//           <li><a href="">About</a></li>
//           <li><a href="">Contact</a></li>
//         </ul>
//       </nav>
//     </>
//   )
// }

// function Header({isLoggedIn}) {
//   if(isLoggedIn){
//     return (
//             <>
//               <header>
//                 <span className="logo">Worship Manager</span>
//                 <NavBar />
//                 <Button text="Sair" />
//               </header>
//             </>
//           )
//   }else{
//     return (
//             <>
//               <header>
//                 <span className="logo">Worship Manager</span>
//                 <Button text="Entrar" />
//               </header>
//             </>
//           )
//   }
  
// }

// interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
//   children: React.ReactNode;
// }

// function Button({text}) {
//   return <button className={`${lusitana.className} btn-violet`}>{text}</button>
// }

export default function App() {
  return (
    <>
      <Header isLoggedIn={true}/>
      <div className="container">
        {/* <h1 className = {`${montserrat.className} antialiased`}>Gerencie seus Cultos com Facilidade</h1> */}
        <h1 className = {`${playfairDisplay.className} antialiased`}>Gerencie seus Cultos com Facilidade</h1>
        <p className="intro">Sistema completo para organizar cronogramas de cultos, gerenciar participantes e agendar músicas de forma simples e eficiente.</p>
        <Cards />
        <Button className='btn-violet'>Começar Agora</Button>
        
      </div>
      <Footer />
    </>
  );
}
