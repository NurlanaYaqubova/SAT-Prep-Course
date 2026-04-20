import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";


import Action1 from "./actions/Action1/Action1";
import Action2 from "./actions/Action2/Action2";
import Action3 from "./actions/Action3/Action3";
import First from "./questionAdd/First/First";

import Course from "./questionAdd/Course/Course";
import Question1 from "./questionAdd/Question1/Question1";
import Question2 from "./questionAdd/Question2/Question2";
import Question3 from "./questionAdd/Question3/Question3";
import Question4 from "./questionAdd/Question4/Question4";
import Question5 from "./questionAdd/Question5/Question5";
import Questionadd from "./questionAdd/Questionadd/Questionadd";

// import Edit1 from "./questionedit/Edit1/Edit1";
// import Edit2 from "./questionedit/Edit2/Edit2";
// import Edit3 from "./questionedit/Edit3/Edit3";
// import Edit4 from "./questionedit/Edit4/Edit4";
// import Edit5 from "./questionedit/Edit5/Edit5";
// import Edit6 from "./questionedit/Edit6/Edit6";
// import Editadd from "./questionedit/Editadd/Editadd";
// import Editdelete from "./questionedit/Editdelete/Editdelete";

// import Createquiz from "./Quizedit/Createquiz/Createquiz";
// import Editquiz from "./Quizedit/Editquiz/Editquiz";
// import Editquiz1 from "./Quizedit/Editquiz1/Editquiz1";
// import Editquiz2 from "./Quizedit/Editquiz2/Editquiz2";
// import Editquiz3 from "./Quizedit/Editquiz3/Editquiz3";
// import Editquiz4 from "./Quizedit/Editquiz4/Editquiz4";
// import Editquiz5 from "./Quizedit/Editquiz5/Editquiz5";
// import End from "./Quizedit/End/End";
// import Quizdelete from "./Quizedit/Quizdelete/Quizdelete";
// import Dashboard from "./Quizedit/Dashboard/Dashboard";

// import Quiz1 from "./createquiz/Quiz1/Quiz1";
// import Quiz2 from "./createquiz/Quiz2/Quiz2";
// import Quiz3 from "./createquiz/Quiz3/Quiz3";
// import Quiz4 from "./createquiz/Quiz4/Quiz4";
// import Quiz4end from "./createquiz/Quiz4end/Quiz4end";
// import Quiz5 from "./createquiz/Quiz5/Quiz5";
// import Quiz6 from "./createquiz/Quiz6/Quiz6";
// import Quiz7 from "./createquiz/Quiz7/Quiz7";
// import Quiz8 from "./createquiz/Quiz8/Quiz8";
// import Dashboard from "./createquiz/Dashboard/Dashboard";
// import Successfull from "./createquiz/Successfull/Successfull";
// import Upload from "./createquiz/Upload/Upload";

// import Add1 from "./courseAdd/Add1/Add1";
// import Add2 from "./courseAdd/Add2/Add2";
// import Add3 from "./courseAdd/Add3/Add3";
// import Add4 from "./courseAdd/Add4/Add4";
// import Add5 from "./courseAdd/Add5/Add5";
// import Insert from "./courseAdd/Insert/Insert";
// import Add6 from "./courseAdd/Add6/Add6";
// import Add7 from "./courseAdd/Add7/Add7";

// import Create1 from "./createCourse/Create1/Create1";
// import Create2 from "./createCourse/Create2/Create2";
// import Create3 from "./createCourse/Create3/Create3";
// import Create4 from "./createCourse/Create4/Create4";
// import Create5 from "./createCourse/Create5/Create5";
// import Create6 from "./createCourse/Create6/Create6";
// import Create7 from "./createCourse/Create7/Create7";
// import Create8 from "./createCourse/Create8/Create8";
// import Create9 from "./createCourse/Create9/Create9";

// import Course1 from "./draftCourse/Course1/Course1";
// import Course2 from "./draftCourse/Course2/Course2";
// import Course3 from "./draftCourse/Course3/Course3";
// import Course4 from "./draftCourse/Course4/Course4";
// import Course5 from "./draftCourse/Course5/Course5";
// import Course6 from "./draftCourse/Course6/Course6";
// import Course7 from "./draftCourse/Course7/Course7";
// import Course8 from "./draftCourse/Course8/Course8";
// import Course9 from "./draftCourse/Course9/Course9";

// import Panel from "./Student/Panel/Panel";
// import Student1 from "./Student/Student1/Student1";
// import Student2 from "./Student/Student2/Student2";
// import Student3 from "./Student/Student3/Student3";
// import Paymenthistory from "./Student/Paymenthistory/Paymenthistory";
// import Discussion from "./Student/Discussion/Discussion";
// import Deletion from "./Student/Deletion/Deletion";
// import Access from "./Student/Access/Access";

// import Data1 from "./settings/Data1/Data1";
// import Comments from "./settings/Comments/Comments";
// import Notes from "./settings/Notes/Notes";
// import Payment from "./settings/Payment/Payment";
// import Quizhistory from "./settings/Quizhistory/Quizhistory";

// import Existing from "./courseEdit/Existing/Existing";
// import Select from "./courseEdit/Select/Select";
// import Select1 from "./courseEdit/Select1/Select1";
// import Select2 from "./courseEdit/Select2/Select2";
// import Select3 from "./courseEdit/Select3/Select3";
// import Select4 from "./courseEdit/Select4/Select4";
// import ConfirmUploadModal from "./courseEdit/ConfirmUploadModal/ConfirmUploadModal";
// import ConfirmCourseDeletion from "./courseEdit/ConfirmCourseDeletion/ConfirmCourseDeletion";




const App: React.FC = () => {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<First />} />
        <Route path="/Action1" element={<Action1 />} />
        <Route path="/Action2" element={<Action2 />} />
        <Route path="/Action3" element={<Action3 />} />

        <Route path="/First" element={<First />} />
        <Route path="/Course" element={<Course />} />
        <Route path="/Question1" element={<Question1 />} />
         <Route path="/Question2" element={<Question2 />} />
         <Route path="/Question3" element={<Question3 />} /> 
         <Route path="/Question4" element={<Question4 />} /> 
         <Route path="/Question5" element={<Question5 />} /> 
         <Route path="/Questionadd" element={<Questionadd />} /> 
{/* 
           <Route path="/Edit1" element={<Edit1 />} />
           <Route path="/Edit2" element={<Edit2 />} />
           <Route path="/Edit3" element={<Edit3 />} />
           <Route path="/Edit4" element={<Edit4 />} />
          <Route path="/Edit5" element={<Edit5 />} />
          <Route path="/Edit6" element={<Edit6 />} />
          <Route path="/Editadd" element={<Editadd />} />
           <Route path="/Editdelete" element={<Editdelete />} /> */}

           {/* <Route path="/Createquiz" element={<Createquiz />} />
           <Route path="/Editquiz" element={<Editquiz />} /> 
          <Route path="/Editquiz1" element={<Editquiz1 />} /> 
          <Route path="/Editquiz2" element={<Editquiz2 />} /> 
          <Route path="/Editquiz3" element={<Editquiz3 />} /> 
           <Route path="/Editquiz4" element={<Editquiz4 />} /> 
           <Route path="/Editquiz5" element={<Editquiz5 />} />  
            <Route path="/End" element={<End />} /> 
           <Route path="/Quizdelete" element={<Quizdelete />} /> 
            <Route path="/Dashboard" element={<Dashboard />} />   */}

             {/* <Route path="/Quiz1" element={<Quiz1 />} />
             <Route path="/Quiz2" element={<Quiz2 />} />
              <Route path="/Quiz3" element={<Quiz3 />} />
               <Route path="/Quiz4" element={<Quiz4 />} />
                <Route path="/Quiz4end" element={<Quiz4end />} />
             <Route path="/Quiz5" element={<Quiz5 />} />
             <Route path="/Quiz6" element={<Quiz6 />} />
             <Route path="/Quiz7" element={<Quiz7 />} />
             <Route path="/Quiz8" element={<Quiz8 />} />
             <Route path="/Dashboard" element={<Dashboard />} />
             <Route path="/Successfull" element={<Successfull />} />
              <Route path="/Upload" element={<Upload />} /> */}

              {/* <Route path="/Add1" element={<Add1 />} /> 
              <Route path="/Add2" element={<Add2 />} />
              <Route path="/Add3" element={<Add3 />} />
              <Route path="/Add4" element={<Add4 />} />
               <Route path="/Add5" element={<Add5 />} />
               <Route path="/Insert" element={<Insert />} />
              <Route path="/Add6" element={<Add6 />} />
               <Route path="/Add7" element={<Add7 />} /> */}

              {/* <Route path="/Create1" element={<Create1 />} /> 
              <Route path="/Create2" element={<Create2 />} /> 
               <Route path="/Create3" element={<Create3 />} /> 
               <Route path="/Create4" element={<Create4 />} /> 
               <Route path="/Create5" element={<Create5 />} /> 
               <Route path="/Create6" element={<Create6 />} />
               <Route path="/Create7" element={<Create7 />} /> 
               <Route path="/Create8" element={<Create8 />} /> 
               <Route path="/Create9" element={<Create9 />} /> */}
{/* 
               <Route path="/Course1" element={<Course1 />} /> 
               <Route path="/Course2" element={<Course2 />} /> 
                <Route path="/Course3" element={<Course3 />} /> 
               <Route path="/Course4" element={<Course4 />} /> 
              <Route path="/Course5" element={<Course5 />} /> 
                <Route path="/Course6" element={<Course6 />} /> 
               <Route path="/Course7" element={<Course7 />} /> 
                <Route path="/Course8" element={<Course8 />} />
                <Route path="/Course9" element={<Course9 />} /> */}

                {/* <Route path="/Panel" element={<Panel />} /> 
                <Route path="/Student1" element={<Student1 />} /> 
                <Route path="/Student2" element={<Student2 />} /> 
                <Route path="/Student3" element={<Student3 />} /> 
                <Route path="/Paymenthistory" element={<Paymenthistory />} /> 
                <Route path="/Discussion" element={<Discussion />} />
                <Route path="/Deletion" element={<Deletion />} />
                <Route path="/Access" element={<Access />} /> */}


                {/* <Route path="/Data1" element={<Data1 />} /> 
                <Route path="/Comments" element={<Comments />} />
                <Route path="/Notes" element={<Notes />} />
                <Route path="/Payment" element={<Payment />} />
                <Route path="/Quizhistory" element={<Quizhistory />} /> */}

                {/* <Route path="/Existing" element={<Existing />} /> 
                 <Route path="/Select" element={<Select />} /> 
                <Route path="/Select1" element={<Select1 />} /> 
                 <Route path="/Select2" element={<Select2 />} /> 
                 <Route path="/Select3" element={<Select3 />} /> 
                 <Route path="/Select4" element={<Select4 />} /> */}
                 {/* <Route path="/ConfirmUploadModal" element={<ConfirmUploadModal />} /> 
                 <Route path="/ConfirmCourseDeletion" element={<ConfirmCourseDeletion />} /> */}




      </Routes>
    </Router>
  );
};

export default App;
