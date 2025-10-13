// import { render, screen } from '@testing-library/react';
// import HomePage from '../src/app/page';
// import { getUser } from '@/lib/dal';

// // ✅ Mock dal
// jest.mock('@/lib/dal', () => ({
//   getUser: jest.fn(),
// }));

// // ✅ Inline CSS mock (ESM safe)
// jest.mock('./HomePage.module.css', () => {
//   return {};
// });

// // Mock child components
// jest.mock('@/app/components/GoalStatus', () => () => <div>GoalStatus</div>);
// jest.mock('@/app/components/StreakTracker', () => () => <div>StreakTracker</div>);
// jest.mock('./HeroMessage', () => ({ firstName }: { firstName: string }) => (
//   <div>HeroMessage: {firstName}</div>
// ));

// describe('HomePage', () => {
//   it('renders HeroMessage and components when user exists', async () => {
//     (getUser as jest.Mock).mockResolvedValue({
//       firstName: 'Theo',
//       currentGoalStreak: 5,
//       initComplete: false,
//     });

//     render(await HomePage());

//     expect(screen.getByText(/HeroMessage: Theo/)).toBeInTheDocument();
//     expect(screen.getByText(/GoalStatus/)).toBeInTheDocument();
//     expect(screen.getByText(/StreakTracker/)).toBeInTheDocument();
//   });

//   it('renders nothing user-dependent when no user', async () => {
//     (getUser as jest.Mock).mockResolvedValue(null);

//     render(await HomePage());

//     expect(screen.queryByText(/HeroMessage/)).not.toBeInTheDocument();
//     expect(screen.queryByText(/GoalStatus/)).not.toBeInTheDocument();
//     expect(screen.queryByText(/StreakTracker/)).not.toBeInTheDocument();
//   });
// });
