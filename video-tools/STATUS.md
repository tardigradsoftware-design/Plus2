# Video araçları — kurulum durumu

Kontrol: 2026-12-02. Kurulum kullanıcının bilgisayarında değil, bu Arena çalışma ortamında yapıldı.

| # | Kaynak | Durum |
|---|---|---|
| 1 | yt-dlp | Kuruldu; `yt-dlp --version`: 2026.11.23. İnternetten gerçek video indirme denenmedi; ortamın ağ izinleri sınırlı. |
| 2 | OpenAI Whisper | Kuruldu; CLI ve Python import başarılı (20250625, Torch 2.9.1). CUDA yok. Model ağırlıkları indirilmedi; gerçek transkripsiyon henüz doğrulanmadı. |
| 3 | FFmpeg Skill | `.claude/skills/ffmpeg-skill` kuruldu; FFmpeg 9.0.2 vendor build ve FFprobe mevcut. H.264 test dosyası oluşturma ve skill `probe.py` başarılı. Doctor: 0 gerekli yetenek eksik; vendor sürüm tespiti/test kapsamı uyarısı var. |
| 4 | Remotion | CLI/runtime 4.0.548 ve skill dosyaları kuruldu. Uçtan uca render doğrulanmadı; standart tarayıcı indirmesi/ağ erişimi sorunlu. Alternatif Chromium denendi; WebGL testi başarısız. |
| 5 | HyperFrames | CLI 0.10.8 ve 9 skill kuruldu. Ghost Editor ayrıca kendi sabitlenmiş 0.8.159 sürümünü çağırır. Uçtan uca render doğrulanmadı; tarayıcı/WebGL ortamı engeli sürüyor. |
| 6 | Ghost Editor | Skill ve temel Python bağımlılıkları mevcut. Kısmi: doctor 14 başarılı, 3 eksik: Gemini anahtarı, SFX kiti, müzikler. Ek modeller, emoji ve diğer opsiyoneller kurulmadı. Tam hazır sayılmamalı. |
| 7 | Claude Shorts | `.claude/skills/shorts` workflow, script ve şablonları eklendi. Harici servis/model ve proje bağımlılıkları iş bazında doğrulanacak. |
| 8 | iart-ai Motion Skills | Üst depo bir katalog; bağlantı verdiği 19 alt paketten mevcut skill'ler kuruldu. İsim çakışmalarında mevcut skill korunmuş olabilir; kesin kaynak eşlemesi `skills-lock.json`. Manim gibi tüm olası çalışma motorları ayrıca kurulmuş sayılmaz. |
| 9 | Barty-Bart Motion Graphics | 6 skill kuruldu: motion-broll, object-separation, explainer-high-energy, explainer-default, explainer-engaging, sound-effects. Büyük arka plan ayırma modelleri ve tüm opsiyonel bağımlılıklar indirilmedi. |
| 10 | Motion Editor / Motion Video Director | `.claude/skills/motion-video-director` kuruldu. Onay aşamalı workflow ve helper script'ler mevcut; API ve render gereksinimleri seçilen işe bağlı. |
| 11 | Three.js Skills | 12 skill kuruldu. Bu bir bilgi/workflow paketi; GPU/WebGL render yeteneği sağlamaz. |
| 12 | Awesome Claude Video Skills | `references/awesome-claude-video-skills` altında kaynak listesi eklendi; çalıştırılabilir uygulama değil. Listedeki her üçüncü taraf araç kurulmadı. |
| 13 | Opus Motion Library | Skill + yerel kaynak/katalog/şablonlar `opus-motion-library/` altında. `npm ci`, `npx tsc --noEmit` ve `node cli/mgl.mjs suggest 'title reveal'` başarılı. Video render ve yerel TTS modelleri doğrulanmadı/indirilmedi. |
| 14 | Awesome Opus Motion Design | `references/awesome-opus-5-5-motion-design` altında prompt ve kaynak koleksiyonu eklendi; ayrı çalıştırılabilir uygulama değil. |

## Konumlar ve kalıcılık

- Toplam 155 üst seviye skill dizini: proje kökünden `.claude/skills/`.
- Upstream commit bilgileri: `sources.json`, skill bazında `../skills-lock.json`.
- Ana Node araçları bu ortamda `/home/user/.local/share/plus2-tools/node_modules`; Python sanal ortamı aynı dizinde `venv/`. `/usr/local/bin` komutları bunlara bağlıdır. **Bu dış dizinler yeni Arena ortamına taşınmayabilir**; kilit dosyaları ve Python envanteri burada saklandı.
- Yeni ortamda Node araçlarını geri kurmak için bu dizinde `npm ci --ignore-scripts`; Opus için `cd opus-motion-library && npm ci --ignore-scripts`. Chromium ayrıca uygun sistem kütüphaneleri ve çalıştırma ayarları gerektirir; npm kurulumu render garantisi değildir.
- `python-installed.txt` mevcut ortam envanteridir; büyük CUDA paketleri içerir, CPU ortamında körlemesine kurulması önerilmez. Temel kurulum: bir Python 3.11 venv içinde `pip install yt-dlp==2026.11.23 openai-whisper==20250625 imageio-ffmpeg==0.8.2`; Torch için ortama uygun CPU/GPU dağıtımı seçilmeli. FFmpeg/FFprobe PATH ayrıca ayarlanmalı.
- Büyük tanıtım GIF/video dosyaları ve Opus galeri/önizleme sitesi kopyalanmadı. Çalışma kaynakları, skill belgeleri ve lisanslar korundu. Eksik örnek medya upstream kaynaklarından alınabilir.
- Ghost Editor ve FFmpeg Skill kontrol çıktıları: `checks/`.

## Üretime geçmeden

`../AGENTS.md` zorunlu workflow seçimini kaydeder. İlgili `SKILL.md` ve script'ler okunacak; önce küçük gerçek render/transkripsiyon testi, sonra üretim yapılacak. Whisper model deposu, fontlar, harici ses/görsel servisleri ve bazı indirme sunucuları mevcut ağ izinleri dışında kalabilir. API anahtarları kaydedilmedi ve ücretli servis çağrısı yapılmadı. Kullanıcıya ait medya harici servise izinsiz gönderilmeyecek.

## GitHub Actions geçişi

Render ve CPU araç/model kurulum-test workflow'ları bu çalışma dalına gönderildi. PR: https://github.com/tardigradsoftware-design/Plus2/pull/1

Varsayılan taslak: uzun kenar 240 px, JPEG 35, H.264 CRF 40, ultrafast. Final yalnızca kullanıcı onayından sonra. npm/browser/model önbellekleri ve eski çalışmayı iptal etme ayarlı.

**Henüz Actions çalışması oluşmadı.** Dal push'undan sonra `gh run list` boş döndü; `gh workflow run video-render.yml --ref arena/2a298abb-plus2` HTTP 404 verdi. Workflow'lar varsayılan dalda yok. Actions yönetim izinleri sorgusu 403; ayar değiştirilmedi. PR varsayılan dala alınmadan/manual dispatch erişimi doğrulanmadan render veya model kurulumu başarılı sayılamaz. GPU runner ve ücretli servis kurulmadı.
