import { UserPlus, LogIn, Workflow } from 'lucide-react'
import { useNavigate } from 'react-router-dom'

const About = () => {
    const navigate = useNavigate()

    const AboutCards = [
        {
            id: 1,
            icon: <UserPlus size={22} />,
            heading: 'Student Registration',
            subheading: 'Create your student identity and get started with the registration process.',
            action: () => navigate('/student/signup'),
            available: true,
        },
        {
            id: 2,
            icon: <LogIn size={22} />,
            heading: 'Student Login',
            subheading: 'Securely access your student account and manage your information.',
            action: () => navigate('/student/login'),
            available: true,
        },
        {
            id: 3,
            icon: <Workflow size={22} />,
            heading: 'Process Flowchart',
            subheading: 'Explore the complete student identity and email management workflow.',
            available: false,
        },
    ]

    return (
        <section id="about" className="w-full bg-white py-10">
            <div className="mx-auto w-full max-w-6xl px-6">
                <div className="mb-14 text-center">
                    <h2 className="mb-6 text-3xl font-bold text-gray-900 md:text-4xl">
                        About SIEM
                    </h2>
                    <p className="mx-auto mb-6 max-w-3xl leading-relaxed text-gray-600">
                        The Student Identity & Email Management is a
                        centralized platform designed to simplify student identity
                        registration and institutional email management at Gautam Buddha
                        University.
                    </p>
                </div>

                <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
                    {AboutCards.map((item) => (
                        <div
                            key={item.id}
                            onClick={item.available ? item.action : undefined}
                            className={`group rounded-2xl bg-[#f8f2f5] p-8 transition duration-300 ${item.available
                                    ? 'cursor-pointer hover:-translate-y-1 hover:shadow-lg'
                                    : 'cursor-not-allowed opacity-80'
                                }`}
                        >
                            <div className="mb-5 flex h-11 w-11 items-center justify-center rounded-xl bg-[#7b3b5a] text-white transition duration-300 group-hover:scale-110">
                                {item.icon}
                            </div>
                            <div className="mb-2 flex items-center justify-between gap-2">
                                <h3 className="text-lg font-semibold text-gray-900">
                                    {item.heading}
                                </h3>
                                {!item.available && (
                                    <span className="whitespace-nowrap rounded-full bg-[#7b3b5a]/10 px-3 py-1 text-xs font-medium text-[#7b3b5a]">
                                        Coming Soon
                                    </span>
                                )}
                            </div>
                            <p className="text-sm leading-relaxed text-gray-600">
                                {item.subheading}
                            </p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    )
}

export default About