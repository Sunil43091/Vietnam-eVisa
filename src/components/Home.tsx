import Banner from "./Banner"
import ComparisonTable from "./ComparisonTable"
import CustomerReviews from "./CustomerReviews"
import EligibilityChecker from "./EligibilityChecker"
import FrequentlyAskedQuestions from "./FrequentlyAskedQuestions"
import HowItWorks from "./HowItWorks"
import PricingPlans from "./PricingPlans"
import ProcessingTime from "./ProcessingTime"
import ReadyToApply from "./ReadyToApply"
import Requirements from "./Requirements"
import VisaTypes from "./VisaTypes"
import WhyChooseUs from "./WhyChooseUs"


export default function Home() {
  return (
    <>
      <Banner />
      <VisaTypes/>
      <EligibilityChecker/>
      <HowItWorks/>
      <ProcessingTime/>
      <Requirements/>
      <WhyChooseUs/>
      <ComparisonTable/>
      <PricingPlans/>
      <CustomerReviews/>
      <FrequentlyAskedQuestions/>
      <ReadyToApply/>
    </>
  )
}
