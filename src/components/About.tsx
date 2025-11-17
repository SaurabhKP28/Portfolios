import { Briefcase, Camera, Code, Lightbulb } from 'lucide-react';
import { memo, useCallback, useState } from 'react';
import ProfileImageEditor from './ProfileImageEditor';

const About = memo(function About() {
  const [profileImage, setProfileImage] = useState<string | null>(() => {
    return localStorage.getItem('profileImage');
  });
  const [showImageEditor, setShowImageEditor] = useState(false);

  const handleSaveImage = useCallback((imageUrl: string) => {
    setProfileImage(imageUrl);
    setShowImageEditor(false);
    localStorage.setItem('profileImage', imageUrl);
  }, []);
  return (
    <section id="about" className="min-h-screen flex items-center py-20 bg-slate-50">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-5xl font-bold mb-4 bg-clip-text text-transparent bg-gradient-to-r from-blue-600 to-purple-600">
            About Me
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-blue-600 to-purple-600 mx-auto rounded-full"></div>
        </div>

        <div className="grid md:grid-cols-2 gap-12 items-center max-w-6xl mx-auto">
          <div className="flex justify-center">
            <div className="relative group">
              <div className="w-72 h-72 rounded-full bg-gradient-to-br from-blue-500 to-purple-600 p-1">
                <div className="w-full h-full rounded-full bg-slate-50 flex items-center justify-center overflow-hidden">
                  {profileImage ? (
                    <img
                      src={profileImage}
                      alt="Profile"
                      className="w-64 h-64 rounded-full object-cover"
                      loading="lazy"
                    />
                  ) : (
                    <div className="w-64 h-64 rounded-full bg-gradient-to-br from-blue-400 to-purple-500 flex items-center justify-center text-white text-6xl font-bold">
                      YN
                    </div>
                  )}
                </div>
              </div>
              <button
                onClick={() => setShowImageEditor(true)}
                className="absolute top-4 right-4 bg-white rounded-full p-3 shadow-xl hover:shadow-2xl transition-all duration-300 transform hover:scale-110 opacity-0 group-hover:opacity-100"
                title="Change profile image"
              >
                <Camera className="text-purple-600" size={24} />
              </button>
              <div className="absolute -bottom-4 -right-4 bg-white rounded-full p-4 shadow-xl">
                <Code className="text-purple-600" size={32} />
              </div>
            </div>
          </div>

          <div className="space-y-6">
            <p className="text-lg text-gray-700 leading-relaxed">
              I'm a passionate Full Stack Developer with expertise in building modern web applications.
              I specialize in React, Node.js, Express, and MySQL, creating scalable and efficient solutions.
            </p>
            <p className="text-lg text-gray-700 leading-relaxed">
              With a strong foundation in both frontend and backend technologies, I love turning complex
              problems into simple, beautiful, and intuitive solutions. Currently exploring AI and machine
              learning to enhance user experiences.
            </p>

            <div className="grid grid-cols-3 gap-6 pt-6">
              <div className="text-center p-6 bg-white rounded-xl shadow-lg hover:shadow-xl transition-shadow duration-300">
                <div className="flex justify-center mb-3">
                  <div className="p-3 bg-blue-100 rounded-full">
                    <Briefcase className="text-blue-600" size={24} />
                  </div>
                </div>
                <h3 className="text-3xl font-bold text-gray-800 mb-1">4+</h3>
                <p className="text-gray-600 text-sm">Projects</p>
              </div>

              <div className="text-center p-6 bg-white rounded-xl shadow-lg hover:shadow-xl transition-shadow duration-300">
                <div className="flex justify-center mb-3">
                  <div className="p-3 bg-purple-100 rounded-full">
                    <Code className="text-purple-600" size={24} />
                  </div>
                </div>
                <h3 className="text-3xl font-bold text-gray-800 mb-1">Fresher</h3>
                <p className="text-gray-600 text-sm">Experience</p>
              </div>

              <div className="text-center p-6 bg-white rounded-xl shadow-lg hover:shadow-xl transition-shadow duration-300">
                <div className="flex justify-center mb-3">
                  <div className="p-3 bg-pink-100 rounded-full">
                    <Lightbulb className="text-pink-600" size={24} />
                  </div>
                </div>
                <h3 className="text-3xl font-bold text-gray-800 mb-1">AI</h3>
                <p className="text-gray-600 text-sm">Enthusiast</p>
              </div>
            </div>
          </div>
        </div>

        {showImageEditor && (
          <ProfileImageEditor
            currentImage={profileImage}
            onSave={handleSaveImage}
            onClose={() => setShowImageEditor(false)}
          />
        )}
      </div>
    </section>
  );
});

export default About;
