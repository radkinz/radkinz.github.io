export const projects = [
  {
    slug: "mobile-manipulation-thesis",
    label: "Thesis", year: 2026,
    alt: "A MuJoCo quadruped reaches for a red ball over a gray, gridded lunar heightfield.",
    caption: "MuJoCo replay of a reach starting at −0.20 m, shown in slow motion. I added my lunar heightfield for the render. The original run used a flat floor and Earth gravity. I reproduced a successful reach from three of four starts using a NumPy implementation of the policy. The results below come from the original evaluation.",
    title: "Coordinating a mobile base and arm",
    area: "MIT undergraduate thesis",
    brief: "When a target is just out of reach, how much should a robot drive and how much should it extend its arm?",
    tools: "MuJoCo · Gymnasium · Stable-Baselines3",
    approach: "Space robotics motivated my thesis. I isolated one part of the problem in simulation by placing a ball on a table and varying the robot’s starting distance. I built a Gymnasium environment and trained a PPO policy to command forward speed and six arm joints. The reward encouraged the base to account for 45% of a combined motion score.",
    paper: { kind: "thesis", file: "mobile-manipulation-thesis.pdf", title: "Motion Allocation in Mobile Manipulation: Coordinating Base and Arm Behavior", pages: 50 },
    figures: [
      { images: [["reach-first", "Finger-to-target distance during a reach-first trial"], ["drive-first", "Finger-to-target distance during a drive-first trial"]], page: 35, label: "Thesis · Figure 6.1", note: "Both baseline strategies reduce the distance to the target. The dashed lines mark the start and end of the arm reach." },
      { images: [["arm-motion", "The drive-first curve climbs to nearly two units of cumulative arm motion while reach-first stays below half a unit."]], page: 37, label: "Thesis · Figure 6.3", note: "Driving closer left the arm with a longer path through joint space in this comparison." }
    ],
    finding: "The policy reached the ball from all four starting positions, keeping the finger within 18 cm for five consecutive control steps. I ran 100 evaluation episodes, but the policy and simulation are deterministic, so they repeat four distinct runs. The mean final distance was 14.4 cm. The mean base share of the motion score was 4.6%, well below the 45% target (Table 6.1). In the thesis I read that as the policy preferring the arm. Looking back at the logs, the base drove at its 0.16 m/s speed limit for almost all of every run, so the low share doesn’t show a preference.",
    caveat: "The score combines metres of base travel with changes in joint angles. Its value depends on the units and scaling. A fair test would need a faster base and a better score. I commanded the base pose directly, so this experiment leaves traction, rough terrain and hardware performance open.",
    source: "evidence/episode_summary.csv", accent: "#70d4ef"
  },
  {
    slug: "nonlinear-load-transport",
    label: "MIT 2.152", year: 2026,
    alt: "The mobile base and sliding payload rendered in MuJoCo as the robot drives forward and brakes. The camera follows the robot, and the red payload slides along the shelf.",
    caption: "Native MuJoCo render of the checked-in transport model, replaying recorded sliding-mode states. The camera follows the robot so you can watch the payload shift as it brakes.",
    title: "Braking with a sliding payload",
    area: "MIT 2.152 · Nonlinear Control System Design",
    brief: "I compared four controllers to see whether better path tracking also keeps a moving load steady.",
    tools: "Python · MuJoCo · NumPy",
    approach: "I modeled a 20 kg payload with 15 cm of travel in either direction and ran the same aggressive braking trajectory with four feedback controllers. I logged the base’s position error and the load’s shift relative to the base at 500 Hz for 15 seconds per run.",
    paper: { kind: "paper", file: "nonlinear-load-transport.pdf", title: "Trajectory Tracking Under Internal Payload Motion in Mobile Robot Transport", pages: 22 },
    figures: [
      { images: [["braking", "Four controllers tracking a reference that stops at 1.6 metres."]], page: 12, label: "Figure 3 · Position tracking", note: "Braking begins at two seconds. The sliding-mode controller stays closest to the dashed reference and settles with the least overshoot." },
      { images: [["mass-sweep", "Tracking error increases for all four controllers as the payload increases from 10 to 40 kg."]], page: 15, label: "Figure 6 · Payload mass", note: "All four controllers accumulated more tracking error with heavier loads. Sliding mode had the lowest RMS error at each tested mass." }
    ],
    finding: "Sliding mode cut tracking error by about 79% compared with my baseline PD controller, but most of that gap came from tuning. In a later check, a PD controller with higher gains matched it at the same peak force (0.051 m versus 0.054 m RMS error). In the original comparison, sliding mode also produced the largest peak payload shift, 15.53 cm versus 15.31 cm for baseline PD. Picking a controller on tracking alone would hide that tradeoff.",
    caveat: "Peak shifts slightly exceeded the nominal travel in simulation. Each controller had its own gains. One braking trajectory cannot establish how the controllers will perform on a physical robot or with a different load.",
    source: "metrics.py", accent: "#ffbb76"
  },
  {
    slug: "emotion-guided-co-manipulation",
    label: "HRI simulation", year: 2026,
    preserveAspect: true,
    alt: "Animation from the HRI presentation showing the MuJoCo table-carrying simulation with two robots and colored blocks.",
    caption: "Original animated simulation embedded in our final project presentation. The animation is shown at its original aspect ratio.",
    title: "Carrying a table with a robot partner",
    area: "Human–robot interaction · with Juan Alvarez",
    brief: "Juan Alvarez and I studied how a robot could adapt while carrying a table with a person. This demo uses synthetic inputs.",
    tools: "Python · NumPy · MuJoCo",
    approach: "In our simulation, one robot followed a human operator’s commands while its partner mirrored the motion and corrected table tilt. I connected expression scores to the control loop, worked on mode switching and helped analyze paired trust and workload responses. Juan worked on expression sensing, logging and operator prompts.",
    paper: { kind: "report", file: "emotion-guided-co-manipulation.pdf", title: "Nonverbal Emotion-Guided Interaction for Human-Robot Co-Manipulation", pages: 7 },
    presentation: { file: "emotion-guided-co-manipulation-slides.pdf", pages: 12, note: "The slides show preliminary results from six participants. The final report covers seven and found no significant difference in trust or task load." },
    figures: [
      { images: [["hri-framework", "System diagram connecting joystick input and expression scores to the autonomous follower in MuJoCo."]], page: 2, label: "Figure 1 · System design", note: "The operator steers one robot. The second robot changes its feedback gains according to the selected mode." },
      { images: [["finish-rate", "Mean finish rate by controller for easy, medium and hard disturbances."]], page: 4, label: "Figure 3 · Task completion", note: "The emotion-aware controller had a higher mean finish rate on easy and medium trials. On hard trials, the baseline finished more often." },
      { images: [["survey-summary", "Group averages for trust, task load and perceived success under baseline and emotion-aware control."]], page: 5, label: "Figure 5 · Survey results", note: "Seven people took part. Perceived success was higher on average with the adaptive controller. Paired tests found no statistically significant difference in trust or task load." }
    ],
    finding: "The public demo starts with a mirrored command of −0.1. With a level table and zero velocity, the calm setting changes that command to −0.126 and the stressed setting changes it to −0.114.",
    caveat: "These are synthetic inputs from an offline controller test. The labels describe gain settings. They do not establish what a person felt or whether the controller improved trust. Participant records and recordings remain private.",
    source: "demo.py", accent: "#c0b0ff"
  }
];
