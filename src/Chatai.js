import React, { useState } from "react";
import { ChatComponent } from "@vega/aitutor";

const Chatai = ({ env, users, context, token }) => {
  const [openAIStudy, setOpenAIStudy] = useState(true);




  const getAuthToken = (cb) => new Promise((resolve) => {

    console.log("Token fetched from parent------->:", token);
    resolve(cb ? cb(token) : token);
  });

  const customConfig = {
    showActionIcons: {
      copy: true,
      saveAsNote: false,
      saveAsFlashcard: false,
    },
  };

  const updateBotContainer = () => {
    setOpenAIStudy((prev) => !prev);
  };

  return (
    <div id="aitutor">
      <h1>Chat Bot Integration</h1>
      <ChatComponent
        env={env || "stg"} // default if parent didn't pass
        users={users || {}}
        getAuthToken={getAuthToken}
        theme="default"
        masterTheme="plus"
        context={context || {}}
        showAIStudyIcon
        openAIStudy={openAIStudy}
        customConfig={customConfig}
        toggleAIStudy={updateBotContainer}
        enableMathMLKeyboard={false}
        enableStreamingAPI={true}
        isLDFlagsFetched={true}
        isAITutorSupported={"LIVE"}
        enableProblemSolveFeature={true}
      />
    </div>
  );
};

export default Chatai;
