const generateInsightSummary=(feedbackList)=>{
  if (!feedbackList||feedbackList.length===0) {
    return "No feedback available to generate insights.";
  }
  const categoriesCount = {};

  feedbackList.forEach((fb) => {
    categoriesCount[fb.category] = (categoriesCount[fb.category] || 0) + 1;
  });

  let summary="User feedback summary:\n";

  for(const category in categoriesCount){
    summary+=`- ${categoriesCount[category]} feedback items related to ${category}\n`;
  }

  summary+="Common themes include usability improvements and feature requests.";

  return summary;
};

module.exports=generateInsightSummary;
