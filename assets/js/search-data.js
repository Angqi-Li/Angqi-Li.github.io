// get the ninja-keys element
const ninja = document.querySelector('ninja-keys');

// add the home and posts menu items
ninja.data = [{
    id: "nav-about",
    title: "about",
    section: "Navigation",
    handler: () => {
      window.location.href = "/";
    },
  },{id: "nav-blog",
          title: "blog",
          description: "",
          section: "Navigation",
          handler: () => {
            window.location.href = "/blog/";
          },
        },{id: "nav-publications",
          title: "publications",
          description: "",
          section: "Navigation",
          handler: () => {
            window.location.href = "/publications/";
          },
        },{id: "nav-projects",
          title: "projects",
          description: "",
          section: "Navigation",
          handler: () => {
            window.location.href = "/projects/";
          },
        },{id: "nav-cv",
          title: "cv",
          description: "",
          section: "Navigation",
          handler: () => {
            window.location.href = "/cv/";
          },
        },{id: "post-cluster-based-permutation-test-中文版",
      
        title: "Cluster-Based Permutation Test (中文版)",
      
      description: "Understand a statistical test",
      section: "Posts",
      handler: () => {
        
          window.location.href = "/blog/2025/permutation-zh/";
        
      },
    },{id: "post-cluster-based-permutation-test",
      
        title: "Cluster-Based Permutation Test",
      
      description: "Understand a statistical test",
      section: "Posts",
      handler: () => {
        
          window.location.href = "/blog/2025/Permutation/";
        
      },
    },{id: "post-motor-imagery-bci-application-exploring-common-spatial-pattern-csp-mathematical-understanding",
      
        title: "Motor Imagery BCI Application -- Exploring Common Spatial Pattern (CSP) Mathematical Understanding",
      
      description: "Foundation of ML in BCI Application",
      section: "Posts",
      handler: () => {
        
          window.location.href = "/blog/2025/CSP/";
        
      },
    },{id: "news-new-publication-announcement-innovative-mri-data-undersampling-research-link",
          title: 'New Publication Announcement: Innovative MRI Data Undersampling Research: link',
          description: "",
          section: "News",},{id: "news-new-publication-announcement-scan-adaptive-mri-undersampling-research-for-link",
          title: 'New Publication Announcement: Scan-Adaptive MRI Undersampling Research for : link',
          description: "",
          section: "News",},{id: "news-new-repo-from-github-about-the-study-of-llm",
          title: 'New Repo from github about the study of LLM',
          description: "",
          section: "News",},{id: "news-new-publication-announcement-l-fame-longitudinal-focused-attention-meditation-eeg-dataset-and-benchmark-accepted-at-neurips-2026-paper-hugging-face-dataset",
          title: 'New Publication Announcement: L-FAME: Longitudinal Focused Attention Meditation EEG Dataset and Benchmark, accepted...',
          description: "",
          section: "News",},{id: "news-new-publication-announcement-not-all-mantra-meditations-are-equal-emergence-of-divergent-alpha-oscillatory-dynamics-across-mantras-link",
          title: 'New Publication Announcement: Not all mantra meditations are equal: Emergence of divergent alpha...',
          description: "",
          section: "News",},{id: "news-new-publication-announcement-scan-adaptive-dynamic-mri-undersampling-using-a-dictionary-of-efficiently-learned-patterns-link",
          title: 'New Publication Announcement: Scan-Adaptive Dynamic MRI Undersampling Using a Dictionary of Efficiently Learned...',
          description: "",
          section: "News",},{id: "projects-diffuseclean",
          title: 'DiffuseClean',
          description: "A Diffusion Model Approach for EEG Ocular Artifact Removal",
          section: "Projects",handler: () => {
              window.location.href = "/projects/1_project/";
            },},{
        id: 'social-email',
        title: 'email',
        section: 'Socials',
        handler: () => {
          window.open("mailto:%6C%69%61%6E%67%71%69%31@%6D%73%75.%65%64%75", "_blank");
        },
      },{
        id: 'social-github',
        title: 'GitHub',
        section: 'Socials',
        handler: () => {
          window.open("https://github.com/Angqi-Li", "_blank");
        },
      },{
        id: 'social-orcid',
        title: 'ORCID',
        section: 'Socials',
        handler: () => {
          window.open("https://orcid.org/https://orcid.org/0009-0005-3010-450X", "_blank");
        },
      },{
        id: 'social-scholar',
        title: 'Google Scholar',
        section: 'Socials',
        handler: () => {
          window.open("https://scholar.google.com/citations?user=gNeoT5QAAAAJ", "_blank");
        },
      },{
      id: 'light-theme',
      title: 'Change theme to light',
      description: 'Change the theme of the site to Light',
      section: 'Theme',
      handler: () => {
        setThemeSetting("light");
      },
    },
    {
      id: 'dark-theme',
      title: 'Change theme to dark',
      description: 'Change the theme of the site to Dark',
      section: 'Theme',
      handler: () => {
        setThemeSetting("dark");
      },
    },
    {
      id: 'system-theme',
      title: 'Use system default theme',
      description: 'Change the theme of the site to System Default',
      section: 'Theme',
      handler: () => {
        setThemeSetting("system");
      },
    },];
