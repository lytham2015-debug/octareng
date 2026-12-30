// Integration with the exact app persistence service. Local demo emulators only.
import assert from 'node:assert/strict';
import { deleteApp } from 'firebase/app';
import { terminate } from 'firebase/firestore';
import { UserService } from '../src/services/UserService';
import { auth, db, isEmulator, readOwnAttempts } from '../src/services/FirebaseService';
import { answerEvidence, sectionAnswers, writingEvidence } from '../src/services/LearningAttempt';

assert.ok(isEmulator && auth.app.options.projectId === 'demo-octareng-test');
const email = 'app-attempts-' + Date.now() + '@example.test';
const password = 'TestOnly!1234';
try {
  const registered = await UserService.registerNewStudent({fullName:'QA Student',className:'8A',email,password,avatar:'🐙'});
  assert.ok(registered.success, registered.message);
  const uid = registered.user!.id;
  const answers = sectionAnswers([
    {id:'sample-q1',type:'MULTIPLE_CHOICE',prompt:'Choose',correctAnswer:'A',explanation:'Test'},
    {id:'sample-q2',type:'SENTENCE_BUILDING',prompt:'Arrange',correctAnswer:'I am happy',explanation:'Test'},
    {id:'sample-q3',type:'TRUE_FALSE',prompt:'Choose',correctAnswer:'true',explanation:'Test'}
  ], { 'sample-q1':'B' }, { 'sample-q2':['I','am','happy'] });
  UserService.recordUnitTopicSectionCompletion(1,'Unit 1','grammar','Grammar',33,10,5,{ durationSeconds:12,answers });
  UserService.recordLessonCompletion('lesson-1','Lesson 1','Unit 1',1,100,5,2,'VOCABULARY',{
    durationSeconds:20,answers:[answerEvidence({id:'q',type:'MULTIPLE_CHOICE',prompt:'Pick',correctAnswer:'A',explanation:''},'A',true)]
  });
  UserService.recordUnitTopicSectionCompletion(1,'Unit 1','writing','Writing',75,12,5,{
    durationSeconds:49,answers:[],writing:writingEvidence('Write about a hobby','I love swimming.', {feedback:'Good work',correctedText:'I love swimming.',isFallback:true})
  });
  UserService.recordSpeakingAttempt('sentence1','Speaking topic',60,{
    durationSeconds:8,answers:[answerEvidence({id:'sentence1',type:'SPEAKING',prompt:'Read',correctAnswer:'I love swimming',explanation:''},'I love swim',false,'Try again')]
  });
  // Retrying the queued writes is safe and must not make extra attempts.
  assert.ok(await UserService.saveUser(UserService.getUser()));
  const history = await readOwnAttempts();
  assert.equal(history.length,4);
  assert.equal(history.find(a=>a.section==='GRAMMAR')?.answers[1].correct,true);
  assert.equal(history.find(a=>a.section==='GRAMMAR')?.answers[2].answer,null);
  assert.equal(history.find(a=>a.section==='WRITING')?.writing?.text,'I love swimming.');
  assert.equal(history.find(a=>a.section==='WRITING')?.writing?.assessment,'fallback');
  assert.equal(history.find(a=>a.kind==='speaking')?.answers[0].correct,false);
  assert.equal(UserService.getUser().xp,27);
  console.log('PASS app service: four submissions saved with progress, writing, speaking, and no duplicate on sync');
  await UserService.logout();
  const loggedIn = await UserService.authenticateStudent(email,password);
  assert.ok(loggedIn.success);
  assert.equal(loggedIn.user?.id,uid);
  assert.equal(loggedIn.user?.xp,27);
  assert.equal((await readOwnAttempts()).length,4);
  console.log('PASS app service: progress and all submissions restored after sign-out/sign-in');
} finally {
  if (UserService.isSessionActive()) await UserService.logout().catch(()=>{});
  await terminate(db);
  await deleteApp(auth.app);
}
