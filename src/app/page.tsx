import Hero from "@/components/Hero";
import Treatments from "@/components/Treatments";
import Results from "@/components/Results";
import DoctorProfile from "@/components/DoctorProfile";
import AppointmentForm from "@/components/AppointmentForm";
import Location from "@/components/Location";
import WhyChooseUs from "@/components/WhyChooseUs";

export default function Home() {
    return (
        <>
            <Hero />
            <Treatments />
            <WhyChooseUs />
            <DoctorProfile />
            <Results />
            <AppointmentForm />
            <Location />
        </>
    );
}
