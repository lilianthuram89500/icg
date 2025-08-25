// ...existing scripts above...

// Slideshow Références
document.addEventListener('DOMContentLoaded', function () {
  // Sample data: replace image paths and text as needed
  const slides = [
    {
      image: 'imgs/ref1.png',
      title: "Analyse de la situation financière de 14 industries afin de déterminer le niveau d’accompagnement financier dont elles ont besoin de la part de l’Union Européenne pour que les investissements soient soutenables.",
      desc: "Cette mission s’inscrit dans le cadre du projet de dépollution de la Baie de Hann, au Sénégal, et de la construction d'une station d’épuration des eaux usées."
    },
    {
      image: 'imgs/ref2.png',
      title: "Étude d’impact environnemental et social pour le développement d’un nouveau site industriel.",
      desc: "Évaluation des risques et recommandations pour une mise en conformité avec les standards internationaux."
    },
    {
      image: 'imgs/ref3.png',
      title: "Accompagnement d’une banque de développement dans la création d’un fonds climat.",
      desc: "Structuration, gouvernance et mobilisation des financements pour des projets durables."
    },
    {
      image: 'imgs/ref4.png',
      title: "Mise en place d’indicateurs ESG pour un groupe agroalimentaire.",
      desc: "Formation des équipes et suivi des reportings annuels."
    },
    {
      image: 'imgs/ref5.png',
      title: "Audit de conformité RSE pour une entreprise du secteur minier.",
      desc: "Identification des axes d’amélioration et élaboration d’un plan d’action correctif."
    },
    {
      image: 'imgs/ref6.png',
      title: "Conseil en inclusion financière auprès d’une institution publique.",
      desc: "Développement de programmes pour favoriser l’accès aux services bancaires."
    },
    {
      image: 'imgs/ref7.png',
      title: "Évaluation de projets d’énergies renouvelables pour investisseurs internationaux.",
      desc: "Analyse de la rentabilité et des impacts environnementaux."
    },
    {
      image: 'imgs/ref8.png',
      title: "Organisation d’ateliers de sensibilisation climat pour des collectivités locales.",
      desc: "Conception de supports pédagogiques et animation des sessions."
    },
    {
      image: 'imgs/ref9.png',
      title: "Appui à la stratégie de développement durable d’un groupe hôtelier.",
      desc: "Réalisation du diagnostic et déploiement des meilleures pratiques."
    },
    {
      image: 'imgs/ref10.png',
      title: "Étude comparative des politiques d’équité hommes-femmes dans le secteur public.",
      desc: "Propositions d’évolution réglementaire et accompagnement à la mise en œuvre."
    }
  ];

  let currentSlide = 0;

  const slideContainer = document.querySelector('.slideshow-slide');
  const prevBtn = document.querySelector('.slideshow-prev');
  const nextBtn = document.querySelector('.slideshow-next');
  const dotsContainer = document.querySelector('.slideshow-dots');

  function showSlide(index) {
    // Clamp index
    if (index < 0) index = slides.length - 1;
    if (index >= slides.length) index = 0;
    currentSlide = index;

    // Render slide
    const slide = slides[currentSlide];
    slideContainer.innerHTML = `
      <div class="slide-card">
        <img src="${slide.image}" alt="Référence ${currentSlide + 1}" class="slide-image" />
        <div class="slide-title">${slide.title}</div>
        <div class="slide-desc">${slide.desc}</div>
      </div>
    `;

    // Render dots
    dotsContainer.innerHTML = '';
    for (let i = 0; i < slides.length; i++) {
      const dot = document.createElement('span');
      dot.className = 'slideshow-dot' + (i === currentSlide ? ' active' : '');
      dot.addEventListener('click', () => showSlide(i));
      dotsContainer.appendChild(dot);
    }
  }

  // Navigation
  prevBtn.addEventListener('click', () => showSlide(currentSlide - 1));
  nextBtn.addEventListener('click', () => showSlide(currentSlide + 1));

  // Keyboard navigation (optional)
  document.addEventListener('keydown', function(e) {
    if (document.activeElement.tagName === 'INPUT' || document.activeElement.tagName === 'TEXTAREA') return;
    if (e.key === 'ArrowLeft') showSlide(currentSlide - 1);
    if (e.key === 'ArrowRight') showSlide(currentSlide + 1);
  });

  // Initial render
  showSlide(0);
});

// ...other scripts below...