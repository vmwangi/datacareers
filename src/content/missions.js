/* Find Your Lane: the seven missions, one file per track in ./missions/.
   Each mission follows one Kenyan organisation through five rounds, and each round puts one
   idea from the talk into practice: Depth, Context, Influence, Leadership, Growth.

   Each round:
     theme   the idea from the talk this round practises
     title   short name of the decision
     scene   read aloud by the Reader (about 15 seconds, 55 words at most)
     ask     the question the group answers
     best    the letter of the best answer
     options five options, A to E, in fixed order (never shuffled)
               t     the option text (starts with a verb)
               kind  best | partial | mistake | elsewhere
               why   what the choice leads to, shown after the group locks it
     note    the Field Note shown after the best answer

   The multiple-choice rules (similar lengths, best answer never the longest, answer key
   positions) are checked by the tests in src/tests/content.test.js. */
import BI from './missions/bi.js';
import DS from './missions/ds.js';
import DA from './missions/da.js';
import DE from './missions/de.js';
import ST from './missions/st.js';
import SY from './missions/sy.js';
import DG from './missions/dg.js';

const MISSIONS = { BI, DS, DA, DE, ST, SY, DG };

export default MISSIONS;
