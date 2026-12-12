function path(title,icon,color,rows){
  const graph={},hours={}
  for(const [name,time,...parents] of rows){
    graph[name]=parents
    hours[name]=time
  }
  return {title,icon,color,graph,hours}
}
const web=[['HTML',6],['CSS',10],['Git',4],['JavaScript',24,'HTML'],['Responsive Design',8,'HTML','CSS'],['GitHub',3,'Git']]
const server=[['Node.js',14,'JavaScript'],['SQL',10],['REST APIs',12,'Node.js'],['Databases',8,'SQL'],['Authentication',8,'REST APIs','Databases']]
export const paths=[
  path('Full Stack Development','layers','#a78bfa',[...web,
    ['Node.js',14,'JavaScript'],['React',20,'JavaScript','Responsive Design'],['Deployment',6,'GitHub'],
    ['REST APIs',12,'Node.js'],['Databases',10,'Node.js'],['Full Stack Project',18,'REST APIs','Databases','React','Deployment']]),
  path('Machine Learning','brain','#53caff',[
    ['Python',18],['Linear Algebra',14],['Statistics',12],['NumPy',6,'Python'],['Probability',8,'Statistics'],
    ['Data Preparation',10,'NumPy'],['Regression',12,'Linear Algebra','Probability','NumPy'],
    ['Classification',10,'Regression','Data Preparation'],['Model Evaluation',8,'Classification']]),
  path('Docker and DevOps','box','#5d9fff',[
    ['Linux',12],['Networking',8],['Git',4],['Shell Scripting',6,'Linux'],['Docker',10,'Linux','Networking'],['GitHub',3,'Git'],
    ['Docker Compose',6,'Docker'],['CI/CD',10,'Shell Scripting','Docker','GitHub'],['Orchestration',14,'Docker Compose','CI/CD']]),
  path('Data Structures and Algorithms','tree','#ffaf63',[
    ['Programming',18],['Discrete Math',12],['Arrays',6,'Programming'],['Recursion',6,'Programming'],['Big O',4,'Discrete Math'],
    ['Linked Lists',6,'Arrays'],['Sorting',8,'Arrays','Recursion','Big O'],['Trees',10,'Recursion'],['Graphs',12,'Trees','Linked Lists'],['Dynamic Programming',12,'Sorting','Graphs']]),
  path('React Development','atom','#4cd9e9',[...web,
    ['JSX',4,'JavaScript'],['Components',8,'JSX','Responsive Design'],['State and Props',8,'Components'],
    ['Hooks',10,'State and Props'],['Routing',6,'Components'],['React Project',14,'Hooks','Routing','GitHub']]),
  path('Backend Development','server','#4dd5aa',[
    ['JavaScript',24],['HTTP',4],...server.map(row=>row[0]==='REST APIs'?[...row,'HTTP']:row),
    ['API Testing',6,'REST APIs'],['Backend Project',16,'Authentication','API Testing']])
]
