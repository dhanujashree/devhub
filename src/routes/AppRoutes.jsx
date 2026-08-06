import { Routes, Route } from 'react-router-dom';
import Dashboard from '../pages/Dashboard';
import Profile from '../pages/Profile';
import Github from '../pages/Github';
import Projects from '../pages/Projects';
import Learning from '../pages/Learning';
import Certificates from '../pages/Certificates';
import Goals from '../pages/Goals';
import Notes from '../pages/Notes';
import Analytics from '../pages/Analytics';
import Settings from '../pages/Settings';

export default function AppRoutes(){
  return (
    <Routes>
      <Route path='/' element={<Dashboard/>} />
      <Route path='/profile' element={<Profile/>} />
      <Route path='/github' element={<Github/>} />
      <Route path='/projects' element={<Projects/>} />
      <Route path='/learning' element={<Learning/>} />
      <Route path='/certificates' element={<Certificates/>} />
      <Route path='/goals' element={<Goals/>} />
      <Route path='/notes' element={<Notes/>} />
      <Route path='/analytics' element={<Analytics/>} />
      <Route path='/settings' element={<Settings/>} />
    </Routes>
  )
}
