// import { useState } from "react";
// import Resume from "./Resume";
// import ResumeDownload from "./ResumeDownload";

// export default function ResumeContainer() {
//   const [resumeData, setResumeData] = useState<any>(null);
//   const handleFormSubmit = (data: any) => {
//     setResumeData(data);
//   };
//   const handleBack = () => {
//     setResumeData((prev: any) => ({ ...prev }));
//   };
//   return (
//     <div>
//       {!resumeData ? (
//         <Resume onSubmit={handleFormSubmit} initialData={{ resumeData }} />
//       ) : (
//         <ResumeDownload resumeData={resumeData} onBack={handleBack} />
//       )}
//     </div>
//   );
// }
//---------------------------------
import { useState } from "react";
import Resume from "./Resume";
import ResumeDownload from "./ResumeDownload";

export default function ResumeContainer() {
  const [resumeData, setResumeData] = useState<any>(null);
  const [showDownload, setShowDownload] = useState(false);

  const handleFormSubmit = (data: any) => {
    setResumeData(data);
    setShowDownload(true); // switch to download view
  };

  const handleBack = () => {
    setShowDownload(false); // go back to edit form
  };

  return (
    <div>
      {!showDownload ? (
        <Resume onSubmit={handleFormSubmit} initialData={resumeData} />
      ) : (
        <ResumeDownload resumeData={resumeData} onBack={handleBack} />
      )}
    </div>
  );
}
