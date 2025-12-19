import { Heart, Award, Users, Sparkles } from 'lucide-react';

const About = () => {
  return (
    <div className="py-12 animate-fade-in">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-bold text-foreground">
            Sobre a Florísis
          </h1>
          <p className="mt-4 text-muted-foreground max-w-2xl mx-auto">
            Uma história de amor pela decoração e pelo encantamento de cada momento especial
          </p>
        </div>

        {/* Story */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-20">
          <div className="relative">
            <div className="aspect-[4/3] rounded-3xl overflow-hidden florisis-shadow-lg">
              <img
                src="https://images.unsplash.com/photo-1519225421980-715cb0215aed?w=800"
                alt="Florísis Decorações"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="absolute -bottom-6 -right-6 p-6 bg-card rounded-3xl florisis-shadow hidden lg:block">
              <p className="text-3xl font-bold text-florisis-pink-dark">10+</p>
              <p className="text-sm text-muted-foreground">Anos de experiência</p>
            </div>
          </div>

          <div>
            <h2 className="text-3xl font-bold text-foreground mb-6">Nossa História</h2>
            <div className="space-y-4 text-muted-foreground leading-relaxed">
              <p>
                A Florísis Decorações nasceu do sonho de transformar ambientes em cenários mágicos. 
                Desde 2014, dedicamo-nos a criar decorações que encantam e emocionam.
              </p>
              <p>
                Nossa equipe é formada por profissionais apaixonados pelo que fazem, sempre 
                buscando inovação e excelência em cada projeto. Cada decoração é pensada 
                com carinho e atenção aos mínimos detalhes.
              </p>
              <p>
                Acreditamos que cada evento é único e merece uma decoração à altura. 
                Por isso, trabalhamos lado a lado com nossos clientes para entender 
                seus sonhos e transformá-los em realidade.
              </p>
            </div>
          </div>
        </div>

        {/* Values */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-20">
          {[
            { icon: Heart, title: 'Paixão', desc: 'Amamos o que fazemos e isso reflete em cada criação' },
            { icon: Award, title: 'Qualidade', desc: 'Materiais premium e acabamento impecável' },
            { icon: Users, title: 'Atendimento', desc: 'Relacionamento próximo e personalizado' },
            { icon: Sparkles, title: 'Criatividade', desc: 'Ideias inovadoras e designs exclusivos' },
          ].map((value, index) => (
            <div
              key={index}
              className="p-6 bg-card rounded-3xl florisis-shadow text-center hover:florisis-shadow-lg transition-all duration-300"
            >
              <div className="inline-flex p-4 rounded-2xl bg-primary mb-4">
                <value.icon className="h-6 w-6 text-primary-foreground" />
              </div>
              <h3 className="font-semibold text-foreground">{value.title}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{value.desc}</p>
            </div>
          ))}
        </div>

        {/* Stats */}
        <div className="florisis-gradient rounded-3xl p-12">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            {[
              { value: '500+', label: 'Eventos realizados' },
              { value: '1000+', label: 'Clientes satisfeitos' },
              { value: '50+', label: 'Tipos de decoração' },
              { value: '10+', label: 'Anos no mercado' },
            ].map((stat, index) => (
              <div key={index}>
                <p className="text-3xl md:text-4xl font-bold text-primary-foreground">{stat.value}</p>
                <p className="mt-1 text-sm text-primary-foreground/80">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;
