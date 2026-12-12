const drive = (id) => `https://drive.google.com/drive/u/0/folders/${id}`;
const photo = (id) =>
  `https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg?auto=compress&cs=tinysrgb&w=480`;

/**
 * Subject cover images, grouped by topic so nearby subjects stay visually related.
 * Photos are free to use under the Pexels license.
 */
const IMAGES = {
  physics: photo('9785607'),
  chemistry: photo('10187625'),
  mathematics: photo('39190845'),
  programming: photo('1089440'),
  electrical: photo('9242887'),
  mechanics: photo('4069389'),
  communication: photo('30781091'),
  blueprint: photo('4458196'),
  graphics: photo('20456575'),
  database: photo('17489150'),
  ai: photo('8849295'),
  machineLearning: photo('8566467'),
  network: photo('17489155'),
  security: photo('38482453'),
  dataViz: photo('38808473'),
  web: photo('14553707'),
  iot: photo('18136105'),
  software: photo('3861951'),
  media: photo('9044090'),
  healthcare: photo('8442027'),
  finance: photo('7567223'),
  nlp: photo('16027824'),
  quantum: photo('25626446'),
  robotics: photo('8439064'),
};

/**
 * Semester-wise academic resource folders for the SHAIDS academic portal.
 * Every subject opens an official Google Drive folder maintained by SHAIDS.
 */
export const SEMESTERS = [
  {
    id: 1,
    label: 'Semester 1',
    code: 'SEM-01',
    tone: 'violet',
    folderColor: '#7c3aed',
    paperColor: '#f4edff',
    subjects: [
      { name: 'Physics 1', link: drive('14j_OIqEyNeJwCBQ9cYqLZ8qfngagAi1f'), image: IMAGES.physics },
      { name: 'Chemistry 1', link: drive('14nmyzCijtIed7smW7LZ1IE1OnaYxgM5M'), image: IMAGES.chemistry },
      { name: 'Mathematics 1', link: drive('14SYFTzsQD49jHFXbLNeUIrtm-k7RvKT0'), image: IMAGES.mathematics },
      { name: 'BEE', link: drive('14usWmG4OzIHWrypQ_EDum0G-XJv1ykPh'), image: IMAGES.electrical },
      { name: 'Mechanics', link: drive('14qlVoeGBEZ7Ud2run6NxWqTdKZfN0EIk'), image: IMAGES.mechanics },
    ],
  },
  {
    id: 2,
    label: 'Semester 2',
    code: 'SEM-02',
    tone: 'blue',
    folderColor: '#3d6bff',
    paperColor: '#eef3ff',
    subjects: [
      { name: 'Mathematics 2', link: drive('1UdLk3AqZ980kCioZWp64922hF8Zp5Q5q'), image: IMAGES.mathematics },
      { name: 'Physics 2', link: drive('18Ga5rpF4cGGMF2IN0FmpZjef2AZi4IPp'), image: IMAGES.physics },
      { name: 'Chemistry 2', link: drive('1C9gJ1Ldp9q2-A_2F_2obKzoNH9whkK72'), image: IMAGES.chemistry },
      { name: 'C Programming', link: drive('1PrNitxghOoqunwXy4jNec8YG-w9wU6pT'), image: IMAGES.programming },
      { name: 'PCE', link: drive('1ZIDlDNxd6DTc3znFU2q2TPwtxt5TZjm2'), image: IMAGES.communication },
      { name: 'Engineering Graphics', link: drive('18PsHdLRiG_uAls1OJRtVhcuAo7KPSCU0'), image: IMAGES.blueprint },
    ],
  },
  {
    id: 3,
    label: 'Semester 3',
    code: 'SEM-03',
    tone: 'gold',
    folderColor: '#c9a25c',
    paperColor: '#f7efdd',
    subjects: [
      { name: 'Mathematics 3', link: drive('1TF0kKbW8wGNhcXBmOASQ5FsOmlCUMJ15'), image: IMAGES.mathematics },
      { name: 'Computer Graphics', link: drive('1B8qD_wzQiLPQc7aBQWXUD_KzWS-mLVb3'), image: IMAGES.graphics },
      { name: 'Data Structures', link: drive('1bxZ_tA4K6GkEKnIbrjGWWFwciva-9sIG'), image: IMAGES.programming },
      { name: 'DSGT', link: drive('1hV_v0Yag_WNOUylNrmJAEJw1e4pDrDSn'), image: IMAGES.mathematics },
      { name: 'DLCOA', link: drive('1UtxWnlA8Ghx5ljBQKcaIcSLC6CvRHyUM'), image: IMAGES.electrical },
    ],
  },
  {
    id: 4,
    label: 'Semester 4',
    code: 'SEM-04',
    tone: 'violet',
    folderColor: '#7c3aed',
    paperColor: '#f4edff',
    subjects: [
      { name: 'Mathematics 4', link: drive('19Ja6WPabtZEgdLhd1endbPW8DUR-5Zzi'), image: IMAGES.mathematics },
      { name: 'Operating System', link: drive('1bnrhgw0VvGPP1E_1LkzjuKS3d1PoI7Cs'), image: IMAGES.software },
      { name: 'AOA', link: drive('1pBQvERR8fy_QeQfWkbR7iN3sA30JIR3R'), image: IMAGES.programming },
      { name: 'DBMS', link: drive('1kdrOGay_IH7dD05oB7ZJKFDC7lv82DCq'), image: IMAGES.database },
      { name: 'Microprocessor', link: drive('1vOtaw2_wODhtJoYs7N8E6gKaXY_3n6KZ'), image: IMAGES.electrical },
    ],
  },
  {
    id: 5,
    label: 'Semester 5',
    code: 'SEM-05',
    tone: 'blue',
    folderColor: '#3d6bff',
    paperColor: '#eef3ff',
    subjects: [
      { name: 'Artificial Intelligence', link: drive('1-XZWSouq-JH9Mvqk6UuSM3hmM3TQXncw'), image: IMAGES.ai },
      { name: 'Computer Network', link: drive('1zwY3u37jWI42J3-IiGK0YkE1GjTiYOgr'), image: IMAGES.network },
      { name: 'Data Warehouse and Mining', link: drive('10GDq7qGAaiwr2NRApqdwrzws0RF3Gj8_'), image: IMAGES.database },
      { name: 'Internet of Things', link: drive('10TqyCTLu0AqP5YQMIpu9W0L2yB3MxXzk'), image: IMAGES.iot },
      { name: 'Web Computing', link: drive('1-DpIKkQwVpQmrNOC9MPnX4fZyYxLnh5I'), image: IMAGES.web },
    ],
  },
  {
    id: 6,
    label: 'Semester 6',
    code: 'SEM-06',
    tone: 'gold',
    folderColor: '#c9a25c',
    paperColor: '#f7efdd',
    subjects: [
      { name: 'Cryptography and System Security', link: drive('10jLjNNiW8T5GYHuOBaU4jb0PL3UDLDAr'), image: IMAGES.security },
      { name: 'Data Analysis and Visualization', link: drive('10ex8LIjLNc9jNyDbRC8hdBv0SFPwZFki'), image: IMAGES.dataViz },
      { name: 'Machine Learning', link: drive('11Im86DQTvCZUxVABYHR_nAB96wOkyVtI'), image: IMAGES.machineLearning },
      { name: 'Software Engineering and Project Management', link: drive('113ul1g7Zc7LDwpdOqShUOLSZuDRd02xU'), image: IMAGES.software },
      { name: 'IVP — Image & Video Processing', link: null, image: IMAGES.media },
    ],
  },
  {
    id: 7,
    label: 'Semester 7',
    code: 'SEM-07',
    tone: 'violet',
    folderColor: '#7c3aed',
    paperColor: '#f4edff',
    subjects: [
      { name: 'AI for Healthcare', link: drive('1JFTNC26OiCvjED8AvKW8m0iJ6WfQZz8p'), image: IMAGES.healthcare },
      { name: 'Deep Learning', link: drive('1hKzLpcCOFvb6aiJgO9Ww_q3iD9Id9FoP'), image: IMAGES.machineLearning },
      { name: 'Cyber Security Laws', link: drive('1YxYTXfPdVx2HtD-51WJ9kcmqDK7ZXQG_'), image: IMAGES.security },
      { name: 'Big Data Analytics', link: drive('1L62L7Ge7L4MN371QhpJJur7AYw4oTYdG'), image: IMAGES.dataViz },
      { name: 'Natural Language Processing', link: drive('1SFe6JztBqY_qItvrl55zUWpo18slGcw6'), image: IMAGES.nlp },
    ],
  },
  {
    id: 8,
    label: 'Semester 8',
    code: 'SEM-08',
    tone: 'blue',
    folderColor: '#3d6bff',
    paperColor: '#eef3ff',
    subjects: [
      { name: 'Advanced Artificial Intelligence', link: drive('17O6SVReC8GVy2T-V4QEs3qR7rMrXUFcN'), image: IMAGES.ai },
      { name: 'Department Level Optional Course-5', link: drive('17O6SVReC8GVy2T-V4QEs3qR7rMrXUFcN'), image: IMAGES.ai },
      { name: 'AI for Financial & Banking Applications', link: drive('17O6SVReC8GVy2T-V4QEs3qR7rMrXUFcN'), image: IMAGES.finance },
      { name: 'Quantum Computing', link: drive('17O6SVReC8GVy2T-V4QEs3qR7rMrXUFcN'), image: IMAGES.quantum },
      { name: 'Reinforcement Learning', link: drive('17O6SVReC8GVy2T-V4QEs3qR7rMrXUFcN'), image: IMAGES.robotics },
    ],
  },
];

export const TOTAL_SUBJECTS = SEMESTERS.reduce((sum, semester) => sum + semester.subjects.length, 0);

export function findSemester(id) {
  return SEMESTERS.find((semester) => semester.id === id) ?? null;
}
