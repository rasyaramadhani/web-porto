const galleryPlaceholder = "/images/gallery/photo-placeholder.svg";

// The first photo in each album is also the card cover.
function hobbyPhoto(id, title, alt, objectPosition = "center", hasThumbnail = true) {
  const category = id.split("-")[0];
  const path = `/images/hobbies/${category}/${id}`;
  return {
    id, title, alt, objectPosition,
    image: `${path}.webp`,
    thumbnail: hasThumbnail ? `${path}-thumb.webp` : undefined,
    zoomable: true,
  };
}

export const hobbyGalleryData = {
  Futsal: [
    hobbyPhoto("futsal-01", "A shot on goal",
      "A player in a blue number 9 jersey prepares to kick the ball toward the indoor goal.", "56% 50%", false),
  ],
  Hiking: [
    hobbyPhoto("hiking-01", "Hillside portrait",
      "A hiker in a red jacket and sunglasses stands with arms folded against a hazy hillside.", "50% 64%"),
    hobbyPhoto("hiking-02", "Balancing on a boulder",
      "A backpacker spreads both arms on a rock below a cloud-covered ridge.", "50% 54%"),
    hobbyPhoto("hiking-03", "Above the ridge",
      "A hiker holds an orange sign against a blue sky and a mountain ridge.", "50% 46%"),
    hobbyPhoto("hiking-04", "Fields in the mist",
      "Sunlight breaks through mist over green fields on a hillside."),
  ],
  Traveling: [
    {
      id: "traveling-main",
      image: "/images/hobbies/traveling.svg",
      title: "Traveling visual",
      description: "Gambar utama yang mewakili minat menjelajah tempat baru dan menemukan sudut pandang berbeda.",
    },
    {
      id: "traveling-photo-2",
      image: galleryPlaceholder,
      title: "Foto traveling 02",
      description: "Slot untuk foto perjalanan yang sudah terverifikasi dan terkait dengan kategori traveling.",
    },
    {
      id: "traveling-photo-3",
      image: galleryPlaceholder,
      title: "Foto traveling 03",
      description: "Slot untuk dokumentasi perjalanan tambahan tanpa mencampurkannya dengan kategori lain.",
    },
  ],
  Photography: [
    hobbyPhoto("photography-01", "Leading lines",
      "Red arches and orange railings frame a person at the far end of a covered walkway.", "10% 50%"),
    hobbyPhoto("photography-02", "Light and shadow",
      "Long shadows cross bright patches of grass on a slope."),
    hobbyPhoto("photography-03", "Dappled light",
      "Sunlight falls on a tree trunk and red foliage beside a tiled roof."),
  ],
  Badminton: [
    {
      id: "badminton-main",
      image: "/images/hobbies/badminton.svg",
      title: "Badminton visual",
      description: "Gambar utama yang mewakili minat pada badminton, ketepatan timing, dan permainan yang fokus.",
    },
    {
      id: "badminton-photo-2",
      image: galleryPlaceholder,
      title: "Foto badminton 02",
      description: "Slot untuk foto badminton yang sudah terverifikasi dari latihan atau pertandingan.",
    },
    {
      id: "badminton-photo-3",
      image: galleryPlaceholder,
      title: "Foto badminton 03",
      description: "Slot untuk dokumentasi badminton tambahan yang tetap terpisah dari hobby lainnya.",
    },
  ],
  Running: [
    {
      id: "running-main",
      image: "/images/hobbies/running.svg",
      title: "Running visual",
      description: "Gambar utama yang mewakili ketertarikan pada lari dan ritme gerakan yang konsisten.",
    },
    {
      id: "running-photo-2",
      image: galleryPlaceholder,
      title: "Foto running 02",
      description: "Slot untuk foto lari yang sudah terverifikasi dari kegiatan atau rute tertentu.",
    },
    {
      id: "running-photo-3",
      image: galleryPlaceholder,
      title: "Foto running 03",
      description: "Slot untuk dokumentasi running tambahan yang dapat diperbarui dengan foto asli.",
    },
  ],
};

export const experienceGalleryData = {
  "01": [
    {
      id: "experience-01-photo-1",
      image: "/images/experiences/experience-1.svg",
      title: "Experience 01 - foto belum tersedia",
      description: "Placeholder untuk foto pengalaman pertama. Tambahkan foto terverifikasi setelah detail pengalaman tersedia.",
    },
    {
      id: "experience-01-photo-2",
      image: galleryPlaceholder,
      title: "Experience 01 - slot 02",
      description: "Slot foto kedua untuk pengalaman pertama dengan deskripsi yang dapat disesuaikan.",
    },
    {
      id: "experience-01-photo-3",
      image: galleryPlaceholder,
      title: "Experience 01 - slot 03",
      description: "Slot foto ketiga untuk pengalaman pertama tanpa menggabungkan pengalaman lain.",
    },
  ],
  "02": [
    {
      id: "experience-02-photo-1",
      image: "/images/experiences/experience-2.svg",
      title: "Experience 02 - foto belum tersedia",
      description: "Placeholder untuk foto pengalaman kedua. Tambahkan foto terverifikasi setelah detail pengalaman tersedia.",
    },
    {
      id: "experience-02-photo-2",
      image: galleryPlaceholder,
      title: "Experience 02 - slot 02",
      description: "Slot foto kedua untuk pengalaman kedua dengan deskripsi yang dapat disesuaikan.",
    },
    {
      id: "experience-02-photo-3",
      image: galleryPlaceholder,
      title: "Experience 02 - slot 03",
      description: "Slot foto ketiga untuk pengalaman kedua tanpa menggabungkan pengalaman lain.",
    },
  ],
  "03": [
    {
      id: "experience-03-photo-1",
      image: "/images/experiences/experience-3.svg",
      title: "Experience 03 - foto belum tersedia",
      description: "Placeholder untuk foto pengalaman ketiga. Tambahkan foto terverifikasi setelah detail pengalaman tersedia.",
    },
    {
      id: "experience-03-photo-2",
      image: galleryPlaceholder,
      title: "Experience 03 - slot 02",
      description: "Slot foto kedua untuk pengalaman ketiga dengan deskripsi yang dapat disesuaikan.",
    },
    {
      id: "experience-03-photo-3",
      image: galleryPlaceholder,
      title: "Experience 03 - slot 03",
      description: "Slot foto ketiga untuk pengalaman ketiga tanpa menggabungkan pengalaman lain.",
    },
  ],
  "04": [
    {
      id: "experience-04-photo-1",
      image: "/images/experiences/experience-4.svg",
      title: "Experience 04 - foto belum tersedia",
      description: "Placeholder untuk foto pengalaman keempat. Tambahkan foto terverifikasi setelah detail pengalaman tersedia.",
    },
    {
      id: "experience-04-photo-2",
      image: galleryPlaceholder,
      title: "Experience 04 - slot 02",
      description: "Slot foto kedua untuk pengalaman keempat dengan deskripsi yang dapat disesuaikan.",
    },
    {
      id: "experience-04-photo-3",
      image: galleryPlaceholder,
      title: "Experience 04 - slot 03",
      description: "Slot foto ketiga untuk pengalaman keempat tanpa menggabungkan pengalaman lain.",
    },
  ],
};
