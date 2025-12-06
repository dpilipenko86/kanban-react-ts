import { Board } from './components/Board';
import avatar1 from './assets/avatars/avatar1.jpg';
import avatar2 from './assets/avatars/avatar2.jpg';

const boardData = {
  title: 'Design weekly',
  description: 'A board to keep track of design progress.',
  lanes: [
    {
      label: 'Last week',
      cards: [
        {
          title: 'Review scope',
          description: 'Review #390.',
          tags: ['Due 4/11', 'Design'],
        },
        {
          title: 'Team retro',
        },
      ],
    },
    {
      label: 'This week',
      cards: [
        {
          avatars: [avatar2, avatar1],
          title: 'Usability test',
          description: 'Research questions with Carina.',
          tags: ['Research'],
        },
      ],
    },
    {
      label: 'Next week',
      cards: [
        {
          avatars: [avatar1],
          title: 'Culture workshop',
          description: "Let's build a great team.",
          tags: ['Due 24/11'],
        },
      ],
    },
  ],
};

function App() {
  return (
    <Board
      title={boardData.title}
      description={boardData.description}
      lanes={boardData.lanes}
    />
  );
}

export default App;
