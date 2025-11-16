import { NavBar } from '@/app/ui/navbar'
import { Button } from '@/app/ui/button'

interface HeaderProps {
  isLoggedIn: boolean;
}

export function Header({ isLoggedIn }: HeaderProps) {
  if(isLoggedIn){
    return (
      <header>
        <span className="logo">Worship Manager</span>
        <NavBar />
        <Button className='btn-violet'>Entrar</Button>
      </header>
    )
  } else {
    return (
      <header>
        <span className="logo">Worship Manager</span>
        <Button className='btn-violet'>Sair</Button>
      </header>
    )
  }
}