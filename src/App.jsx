/* Every screen and its route. Used by main.jsx, and by the screen tests with an in-memory router. */
import { Navigate, Route, Routes } from 'react-router-dom';
import Welcome from './screens/Welcome.jsx';
import Stage from './screens/Stage.jsx';
import Quiz from './screens/Quiz.jsx';
import Matching from './screens/Matching.jsx';
import Result from './screens/Result.jsx';
import Groups from './screens/Groups.jsx';
import Unlock from './screens/Unlock.jsx';
import Briefing from './screens/Briefing.jsx';
import Round from './screens/Round.jsx';
import Debrief from './screens/Debrief.jsx';
import Organizer from './screens/Organizer.jsx';

export default function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<Welcome />} />
      <Route path="/stage" element={<Stage />} />
      <Route path="/quiz" element={<Quiz />} />
      <Route path="/matching" element={<Matching />} />
      <Route path="/result" element={<Result />} />
      <Route path="/groups" element={<Groups />} />
      <Route path="/mission" element={<Unlock />} />
      <Route path="/mission/brief" element={<Briefing />} />
      <Route path="/mission/round" element={<Round />} />
      <Route path="/debrief" element={<Debrief />} />
      <Route path="/organizer" element={<Organizer />} />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}
