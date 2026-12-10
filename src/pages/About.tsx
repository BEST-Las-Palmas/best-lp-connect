import { Card, CardContent } from '@/components/ui/card';
import { useLanguage } from '@/hooks/useLanguage';
import { Goal, Eye, Users, Linkedin, Mail } from 'lucide-react';
import boardMembersData from '@/settings/about.json';
import { getImage } from '@/lib/imageMap';
import { toast } from 'sonner';

const About = () => {
  const { t } = useLanguage();

  // mailto: solo funciona si hay un programa de correo configurado,
  // así que además copiamos el correo y lo mostramos en un aviso.
  const copyEmail = (email: string) => {
    navigator.clipboard?.writeText(email).catch(() => {});
    toast(t('about.board.emailCopied'), { description: email });
  };

  const boardMembers = boardMembersData.map(member => ({
    ...member,
    position: t(member.position),
    quote: t(member.quote),
  }));

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="bg-gradient-hero py-16 md:py-24">
        <div className="container-custom text-center">
          <h1 className="mb-4 text-4xl font-bold text-primary-foreground md:text-5xl animate-fade-in">
            {t('about.title')}
          </h1>
          <p className="mx-auto max-w-2xl text-lg text-primary-foreground/90 animate-slide-up">
            {t('home.about.subtitle')}
          </p>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="section-padding">
        <div className="container-custom">
          <div className="mx-auto mb-16 max-w-3xl text-center">
            <span className="mb-6 inline-block rounded-full bg-[#6CBE2B] px-4 py-2 text-sm font-semibold text-white">
              {t('about.vm.badge')}
            </span>
            <h2 className="mb-6 text-3xl font-bold md:text-5xl">{t('about.vm.title')}</h2>
            <p className="text-lg text-foreground/80">{t('about.vm.intro')}</p>
          </div>

          <div className="grid grid-cols-1 gap-12 text-center md:grid-cols-2">
            <div>
              <Eye className="mx-auto mb-8 h-16 w-16 text-foreground" strokeWidth={1.75} />
              <h3 className="text-2xl font-bold text-primary-dark md:text-3xl">{t('about.vision.title')}</h3>
              <p className="mb-6 text-2xl font-bold md:text-3xl">{t('about.vision.subtitle')}</p>
              <p className="text-lg text-foreground/80">{t('about.vision.text')}</p>
            </div>

            <div>
              <Goal className="mx-auto mb-8 h-16 w-16 text-foreground" strokeWidth={1.75} />
              <h3 className="text-2xl font-bold text-primary-dark md:text-3xl">{t('about.mission.title')}</h3>
              <p className="mb-6 text-2xl font-bold md:text-3xl">{t('about.mission.subtitle')}</p>
              <p className="text-lg text-foreground/80">{t('about.mission.text')}</p>
            </div>
          </div>
        </div>
      </section>

      {/* History Section */}
      <section className="section-padding bg-secondary/50">
        <div className="container-custom">
          <div className="mx-auto max-w-3xl">
            <h2 className="mb-6 text-3xl font-bold text-center">{t('history.title')}</h2>
            <div className="space-y-6 text-muted-foreground">
              <p>
                {t('history.1')}
              </p>
              <p>
                {t('history.2')}
              </p>
              <p>
                {t('history.3')}
              </p>
            </div>
          </div>
        </div>
      </section>

            {/* Board Members */}
      <section className="section-padding">
        <div className="container-custom">
          <div className="mb-12 text-center">
            <div className="mb-4 flex justify-center">
              <Users className="h-12 w-12 text-primary" />
            </div>
            <h2 className="mb-4 text-3xl font-bold md:text-4xl">{t('about.board.title')}</h2>
            <p className="mx-auto max-w-2xl text-muted-foreground">{t('about.board.description')}</p>
          </div>

          <div className="flex flex-wrap justify-center gap-6">
            {boardMembers.map((member, index) => (
              <Card
                key={index}
                className="w-full sm:w-[calc(50%-0.75rem)] lg:w-[calc(33.333%-1rem)] xl:w-[calc(20%-1.2rem)] border-none bg-card shadow-md transition-all hover:shadow-glow hover:scale-105"
              >
                <CardContent className="p-6 text-center">
                  <div className="mb-4 flex h-24 w-24 mx-auto items-center justify-center rounded-full bg-gradient-hero overflow-hidden">
                    {boardMembersData[index].image && getImage(boardMembersData[index].image) ? (
                      <img
                        src={getImage(boardMembersData[index].image)}
                        alt={member.name}
                        className="h-full w-full object-cover"
                      />
                    ) : (
                      // Sin foto: se muestran las iniciales (nombre + primer apellido)
                      <span className="text-3xl font-bold text-primary-foreground">
                        {member.name.split(' ').slice(0, 2).map((word) => word[0]).join('').toUpperCase()}
                      </span>
                    )}
                  </div>
                  <h3 className="mb-1 text-lg font-bold">{member.name}</h3>
                  <p className="mb-3 text-sm font-semibold text-primary">{member.position}</p>
                  <p className="text-xs italic text-muted-foreground mb-3">"{member.quote}"</p>
                  
                  {/* Social links */}
                  <div className="flex justify-center gap-3 mt-4">
                    {boardMembersData[index].linkedin && (
                      <a
                        href={boardMembersData[index].linkedin}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center justify-center h-8 w-8 rounded-full bg-primary/10 hover:bg-primary hover:text-primary-foreground transition-colors"
                        aria-label={`LinkedIn de ${member.name}`}
                      >
                        <Linkedin className="h-4 w-4" />
                      </a>
                    )}
                    {boardMembersData[index].email && (
                      <a
                        href={`mailto:${boardMembersData[index].email}`}
                        onClick={() => copyEmail(boardMembersData[index].email)}
                        title={boardMembersData[index].email}
                        className="flex items-center justify-center h-8 w-8 rounded-full bg-primary/10 hover:bg-primary hover:text-primary-foreground transition-colors"
                        aria-label={`Email de ${member.name}`}
                      >
                        <Mail className="h-4 w-4" />
                      </a>
                    )}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;
