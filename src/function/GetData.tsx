export interface ProfileData {
  Nama: string;
  Tentang: string;
  Skill: { skill: string; bg: string; icon: string }[];
  Project: { Img: string; Title: string; Link: string; Tentang: string }[];
  Cert: { Title: string; Link: string; Image: string }[];
  Social: { Title: string; Link: string; Icon: string }[];
  Lang: string[];
}

const FetchData = async (): Promise<ProfileData> => {
  const res = await fetch(
    "https://b3910e6a9d79.blob.upstash.io/JSON/Info.json",
  );
  if (!res.ok) throw new Error(`HTTP error! status: ${res.status}`);
  return res.json();
};

export default FetchData;
