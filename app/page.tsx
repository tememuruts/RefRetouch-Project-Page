/* eslint-disable @next/next/no-img-element -- paper figures are pre-rendered static assets */
import type { Metadata } from "next";
import { BibtexCopy } from "./BibtexCopy";

const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";
const asset = (path: string) => `${basePath}${path}`;

export const metadata: Metadata = {
  title: "RefRetouch | Tuning-free Personalized Image Retouching",
  description:
    "RefRetouch learns a user's retouching preference from exemplars and applies it to new images without test-time fine-tuning.",
};

const authors = [
  ["Temesgen Muruts Weldengus", "1"],
  ["Binnan Liu", "1"],
  ["Fei Kou", "2"],
  ["Youwei Lyu", "2"],
  ["Jinwei Chen", "2"],
  ["Qingnan Fan", "2†"],
  ["Changqing Zou", "1,3†"],
];

function Cite({ n }: { n: number }) {
  return <a className="cite" href={`#ref-${n}`} aria-label={`Reference ${n}`}>[{n}]</a>;
}

const bibtex = `@inproceedings{weldengus2026refretouch,
  title     = {RefRetouch: Personalized Image Retouching
               without Test-time Fine-tuning},
  author    = {Weldengus, Temesgen Muruts and Liu, Binnan and
               Kou, Fei and Lyu, Youwei and Chen, Jinwei and
               Fan, Qingnan and Zou, Changqing},
  booktitle = {European Conference on Computer Vision (ECCV)},
  year      = {2026}
}`;

const references = [
  <>C. Yang et al. “AdaInt: Learning Adaptive Intervals for 3D Lookup Tables on Real-time Image Enhancement.” <i>CVPR</i>, 2022.</>,
  <>W. Ouyang et al. “RSFNet: A White-box Image Retouching Approach Using Region-specific Color Filters.” <i>ICCV</i>, 2023.</>,
  <>Z.-P. Duan et al. “DiffRetouch: Using Diffusion to Retouch on the Shoulder of Experts.” <i>AAAI</i>, 2025.</>,
  <>V. Bychkovsky et al. “Learning Photographic Global Tonal Adjustment with a Database of Input / Output Image Pairs.” <i>CVPR</i>, 2011.</>,
  <>J. Liang et al. “PPR10K: A Large-scale Portrait Photo Retouching Dataset with Human-region Mask and Group-level Consistency.” <i>CVPR</i>, 2021.</>,
  <>S. Kosugi and T. Yamasaki. “Personalized Image Enhancement Featuring Masked Style Modeling.” <i>IEEE TCSVT</i>, 2024.</>,
  <>Y. Song, H. Qian, and X. Du. “StarEnhancer: Learning Real-time and Style-aware Image Enhancement.” <i>ICCV</i>, 2021.</>,
  <>M. Tschannen et al. “SigLIP 2: Multilingual Vision-language Encoders with Improved Semantic Understanding, Localization, and Dense Features.” <i>arXiv</i>, 2025.</>,
];

export default function Home() {
  return (
    <main id="top">
      <header className="topbar">
        <a className="brand" href="#top">RefRetouch</a>
        <nav className="jump-nav" aria-label="Page sections">
          <a href="#problem">Problem</a>
          <a href="#representation">Representation</a>
          <a href="#rar">RAR</a>
          <a href="#efficiency">Efficiency</a>
          <a href="#references">References</a>
        </nav>
        <a className="paper-link" href={asset("/refretouch-paper.pdf")}>Paper <span>↗</span></a>
      </header>

      <section className="hero section-width">
        <div className="venue"><span /> ECCV 2026</div>
        <h1>Retouch once.<br /><em>Personalize everywhere.</em></h1>
        <p className="hero-deck">
          RefRetouch learns how a user edits from a few examples, then adapts
          that preference to new images—instantly and without test-time fine-tuning.
        </p>
        <div className="hero-actions">
          <a className="btn primary" href={asset("/refretouch-paper.pdf")}>Read paper <span>↗</span></a>
          <a className="btn secondary" href="#method-overview">Explore the method <span>↓</span></a>
        </div>
        <div className="author-line">
          {authors.map(([name, mark]) => <span key={name}>{name}<sup>{mark}</sup></span>)}
        </div>
        <div className="affiliation-line">
          <span><sup>1</sup> Zhejiang University</span>
          <span><sup>2</sup> vivo BlueImage Lab</span>
          <span><sup>3</sup> Zhejiang Lab</span>
          <span><sup>†</sup> Corresponding authors</span>
        </div>
      </section>

      <section className="hero-visual section-wide" aria-label="RefRetouch overview">
        <img src={asset("/media/teaser.jpg")} alt="Overview of single-reference personalization, multi-reference personalization, and photorealistic style transfer" width="2323" height="1687" fetchPriority="high" />
      </section>

      <div className="story-shell">
        <aside className="story-index" aria-label="Research story">
          <span>Research story</span>
          <a href="#problem"><b>01</b> Motivation</a>
          <a href="#representation"><b>02</b> Retouching latent</a>
          <a href="#rar"><b>03</b> Adaptive transfer</a>
          <a href="#efficiency"><b>04</b> Efficiency</a>
          <a href="#retrieval-app"><b>05</b> Beyond retouching</a>
        </aside>

        <div className="story-content">
          <section className="story-section" id="problem">
            <div className="eyebrow"><span>01</span> The problem</div>
            <h2>Retouching is subjective.<br />Most models are not.</h2>
            <div className="prose-columns">
              <p>
                Image retouching is a matter of preference: the same photograph can
                be made bright and airy, muted and cinematic, or warm and nostalgic.
                Yet widely used learning-based methods such as AdaInt <Cite n={1} />,
                RSFNet <Cite n={2} />, and DiffRetouch <Cite n={3} /> learn a fixed
                transformation from one or several experts. Supporting a new user or
                style generally means collecting more paired data and training again.
              </p>
              <p>
                Personalized approaches such as StarEnhancer <Cite n={7} /> and MSM
                <Cite n={6} /> move toward exemplar-driven retouching, but their style
                representations are limited and they do not effectively exploit a
                diverse set of references. The goal is therefore stronger: infer a
                preference from a few examples and apply it immediately to new images.
              </p>
            </div>

            <div className="contrast-card">
              <div>
                <span className="mini-label">Conventional retouching models</span>
                <strong>New style → collect data → retrain</strong>
              </div>
              <span className="contrast-arrow">→</span>
              <div className="accent-panel">
                <span className="mini-label">RefRetouch</span>
                <strong>New examples → retouch immediately</strong>
              </div>
            </div>
          </section>

          <section className="story-section compact-top" id="method-overview">
            <div className="eyebrow"><span>Two requirements</span></div>
            <h2>A tuning-free system must solve two problems.</h2>
            <div className="requirement-grid">
              <article>
                <div className="requirement-no">A</div>
                <p className="mini-label">Understand the preference</p>
                <h3>Represent the edit, not the image.</h3>
                <p>Encode the color and tone transformation between an original image and its retouched counterpart into a transferable latent.</p>
                <a href="#representation">Asymmetric auto-encoder <span>↓</span></a>
              </article>
              <article>
                <div className="requirement-no">B</div>
                <p className="mini-label">Apply it adaptively</p>
                <h3>Choose the right preference for each image.</h3>
                <p>Retrieve references with relevant color and tone, then aggregate their style latents for the query image.</p>
                <a href="#rar">Retrieval-augmented retouching <span>↓</span></a>
              </article>
            </div>
          </section>

          <section className="story-section" id="representation">
            <div className="eyebrow"><span>02</span> Retouching representation</div>
            <h2>Encode the transformation—not the content.</h2>
            <div className="lead-grid">
              <p className="lead">
                Tools such as Lightroom primarily alter global color and tone. The
                standard MIT-Adobe FiveK <Cite n={4} /> and PPR10K <Cite n={5} />
                benchmarks follow the same input-output structure. RefRetouch uses
                that structure as a learning signal.
              </p>
              <p>
                A Siamese SigLIPv2 encoder <Cite n={8} /> sees both the original and
                retouched image. A deliberately lightweight per-pixel MLP decoder
                receives the original RGB value, forcing the 2,048-D latent to carry
                the missing information: the user’s color and tone transformation.
              </p>
            </div>

            <figure className="figure-card architecture-card">
              <img src={asset("/media/architecture.jpg")} alt="RefRetouch asymmetric auto-encoder and retrieval-augmented retouching architecture" width="2685" height="912" loading="lazy" />
              <figcaption><b>Asymmetric by design.</b> A high-capacity visual encoder learns the edit; a small color-space decoder applies it while preserving image structure.</figcaption>
            </figure>

            <div className="result-heading">
              <div><span className="result-tag">Result 01</span><h3>Faithful reconstruction</h3></div>
              <p>If the latent truly captures the edit, it should reconstruct the paired target. RefRetouch leads MSM on all three datasets.</p>
            </div>
            <div className="metric-table-wrap">
              <table className="metric-table">
                <thead><tr><th>Dataset</th><th>MSM</th><th>MSM retrained</th><th>RefRetouch</th></tr></thead>
                <tbody>
                  <tr><td>VCIRB</td><td>27.28 / .900 / .099</td><td>29.61 / .923 / .069</td><td className="best">32.42 / .974 / .035</td></tr>
                  <tr><td>MIT-FiveK</td><td>28.94 / .851 / .137</td><td>26.32 / .803 / .199</td><td className="best">32.95 / .972 / .028</td></tr>
                  <tr><td>PPR10K-A</td><td>29.28 / .943 / .075</td><td>29.71 / .936 / .086</td><td className="best">34.14 / .984 / .019</td></tr>
                </tbody>
              </table>
              <p className="table-note">PSNR ↑ / SSIM ↑ / LPIPS ↓. MSM <Cite n={6} /> retrained uses the same training data as RefRetouch.</p>
            </div>

            <div className="result-heading split-top">
              <div><span className="result-tag">Result 02</span><h3>One reference, unseen content</h3></div>
              <p>On VCIRB, RefRetouch reaches <b>29.13 dB</b> PSNR from one reference, versus 24.35 dB for retrained MSM and 21.00 dB for StarEnhancer.</p>
            </div>
            <figure className="figure-card scroll-figure" tabIndex={0} aria-label="Scrollable single-reference results">
              <img src={asset("/media/single-reference.jpg")} alt="Single-reference personalization results showing reference pairs, new inputs, RefRetouch outputs, and ground truth" width="3373" height="1918" loading="lazy" />
              <figcaption>The learned latent transfers the reference edit across scenes without copying reference content.</figcaption>
            </figure>

            <div className="result-heading split-top">
              <div><span className="result-tag">Result 03</span><h3>Why the asymmetric design matters</h3></div>
              <p>Task adaptation, the color-space MLP, and simple additive conditioning form the strongest combination.</p>
            </div>
            <div className="ablation-grid">
              <article><span>Encoder adaptation</span><strong>32.40</strong><p>PSNR with adapted SigLIPv2</p><small>23.41 with frozen SigLIPv2</small></article>
              <article><span>Decoder design</span><strong>+2.82 dB</strong><p>MLP over UNet decoder</p><small>32.40 vs. 29.58 PSNR</small></article>
              <article><span>Conditioning</span><strong>32.40</strong><p>PSNR with additive conditioning</p><small>31.93 AdaLN; 22.66 cross-attn</small></article>
            </div>
          </section>

          <section className="story-section" id="rar">
            <div className="eyebrow"><span>03</span> Adaptive transfer</div>
            <h2>More references need better selection—not averaging.</h2>
            <div className="lead-grid">
              <p className="lead">
                A user may brighten indoor portraits, cool overexposed landscapes,
                and preserve warm evening scenes. One global average cannot express
                that context-dependent preference.
              </p>
              <p>
                Retrieval-augmented retouching (RAR) compares the query with each
                reference input, selects the top-K most relevant examples, and forms
                a softmax-weighted combination of their retouching latents. The same
                adapted SigLIPv2 backbone supplies both the style representation and
                the color/tone-aware retrieval features.
              </p>
            </div>

            <div className="rar-flow" aria-label="Retrieval-augmented retouching steps">
              <div><span>01</span><b>Encode</b><p>One style latent per reference pair</p></div>
              <div><span>02</span><b>Retrieve</b><p>Top-K references by query similarity</p></div>
              <div><span>03</span><b>Aggregate</b><p>Similarity-weighted preference latent</p></div>
              <div><span>04</span><b>Retouch</b><p>Query-specific color transformation</p></div>
            </div>

            <figure className="figure-card retrieval-card">
              <img src={asset("/media/retrieval.jpg")} alt="Top-four retrieval comparison between adapted and frozen SigLIPv2 features" width="1420" height="409" loading="lazy" />
              <figcaption><b>What adaptation changes.</b> Frozen SigLIPv2 retrieves semantically similar images; the adapted encoder groups images by retouching-relevant color and tone across different content.</figcaption>
            </figure>

            <div className="result-heading split-top">
              <div><span className="result-tag">Result 01</span><h3>Multiple references improve consistently</h3></div>
              <p>On PPR10K-Groups, RefRetouch improves as the set grows, while several baselines remain flat or deteriorate.</p>
            </div>
            <div className="growth-card">
              <div><span>1 reference</span><strong>22.51</strong><small>PSNR · .932 SSIM</small></div>
              <span className="growth-line">→</span>
              <div><span>3 references</span><strong>23.92</strong><small>PSNR · .949 SSIM</small></div>
              <span className="growth-line">→</span>
              <div className="growth-best"><span>6 references</span><strong>25.27</strong><small>PSNR · .961 SSIM</small></div>
            </div>
            <figure className="figure-card tall-result">
              <img src={asset("/media/multi-reference.jpg")} alt="PPR10K-Groups visual comparison with three reference exemplars" width="1120" height="1040" loading="lazy" />
              <figcaption>Three-reference PPR10K-Groups comparison. RefRetouch better preserves the target color and tonal intent across varied portrait scenes.</figcaption>
            </figure>

            <div className="result-heading split-top">
              <div><span className="result-tag">Result 02</span><h3>Tuning-free on standard user benchmarks</h3></div>
              <p>Training-based AdaInt and RSFNet are optimized for each user for 100 epochs. RefRetouch uses only the reference set at inference.</p>
            </div>
            <div className="metric-table-wrap">
              <table className="metric-table standard-table">
                <thead><tr><th>Dataset · 100 refs</th><th>MSM</th><th>AdaInt*</th><th>RSFNet*</th><th>RefRetouch</th></tr></thead>
                <tbody>
                  <tr><td>MIT-FiveK</td><td>22.05 / .807</td><td>22.49 / .854</td><td>22.66 / .860</td><td className="best">23.34 / .920</td></tr>
                  <tr><td>PPR10K</td><td>20.06 / .873</td><td>22.82 / .932</td><td>22.22 / .923</td><td className="best">22.47 / .942</td></tr>
                </tbody>
              </table>
              <p className="table-note">PSNR ↑ / SSIM ↑. *Requires user-specific training. RefRetouch is tuning-free.</p>
            </div>

            <div className="result-heading split-top">
              <div><span className="result-tag">Result 03</span><h3>Retrieval beats indiscriminate averaging</h3></div>
              <p>With 100 MIT-FiveK references, selecting five relevant examples reaches 23.82 dB; combining all references drops to 21.94 dB.</p>
            </div>
            <div className="topk-chart" aria-label="Top-K ablation on MIT-FiveK with 100 references">
              <div><span>Top-1</span><i style={{ width: "72%" }} /><b>21.94</b></div>
              <div><span>Top-3</span><i style={{ width: "88%" }} /><b>23.34</b></div>
              <div className="selected"><span>Top-5</span><i style={{ width: "94%" }} /><b>23.82</b></div>
              <div><span>All</span><i style={{ width: "72%" }} /><b>21.94</b></div>
            </div>

            <div className="result-heading split-top">
              <div><span className="result-tag">Beyond paired references</span><h3>Photorealistic style transfer, out of the box</h3></div>
              <p>By reusing the query as a pseudo reference input, the same model transfers color and atmosphere from a single unpaired style image—without retraining.</p>
            </div>
            <figure className="figure-card style-result">
              <img src={asset("/media/style-transfer.jpg")} alt="Photorealistic style transfer comparison across content and style image pairs" width="998" height="1347" loading="lazy" />
              <figcaption>RefRetouch achieves a 0.917 style score and was placed in the top two for style fidelity in 80.4% of user-study rankings.</figcaption>
            </figure>
            <div className="style-summary">
              <div><strong>0.917</strong><span>style score</span></div>
              <div><strong>80.4%</strong><span>top-2 style fidelity</span></div>
              <div><strong>41.2%</strong><span>top-1 visual appeal</span></div>
            </div>
          </section>

          <section className="story-section" id="efficiency">
            <div className="eyebrow"><span>04</span> Efficiency</div>
            <h2>A high-resolution edit in 1.72 ms.</h2>
            <div className="lead-grid">
              <p className="lead">
                For a fixed latent, the per-pixel MLP is a deterministic RGB-to-RGB
                function. RefRetouch evaluates that function on a regular color grid
                once and stores it as a 3D-LUT.
              </p>
              <p>
                The LUT replaces repeated MLP evaluation with table lookup and
                trilinear interpolation. At 1024 × 1024 it is roughly 25× faster,
                uses 71% less peak memory, and preserves retouching quality.
              </p>
            </div>
            <div className="efficiency-hero">
              <article><span>Latency · 1024²</span><strong>1.72 <small>ms</small></strong><p>vs. 43.21 ms MLP</p></article>
              <article><span>Throughput · 1024²</span><strong>622.7 <small>img/s</small></strong><p>vs. 23.0 img/s MLP</p></article>
              <article><span>Peak memory · 1024²</span><strong>1.98 <small>GB</small></strong><p>vs. 6.93 GB MLP</p></article>
            </div>
            <div className="quality-row">
              <div><span>PPR10K-Groups · 6 refs</span><b>MLP 25.27</b><b>LUT 25.28</b></div>
              <div><span>MIT-FiveK · 100 refs</span><b>MLP 23.33</b><b>LUT 23.34</b></div>
              <p>PSNR (dB) · the LUT introduces no measurable quality loss.</p>
            </div>
          </section>

          <section className="story-section" id="retrieval-app">
            <div className="eyebrow"><span>05</span> Beyond retouching</div>
            <h2>A color-and-tone search engine emerges.</h2>
            <div className="lead-grid">
              <p className="lead">
                The adapted encoder is useful on its own: it organizes images by
                photometric character rather than only by objects or scenes.
              </p>
              <p>
                That makes the representation useful for finding visually coherent
                reference sets, preparing retouching datasets, grouping photo
                collections, or retrieving images with a matching atmosphere.
              </p>
            </div>
            <figure className="figure-card retrieval-extended">
              <img src={asset("/media/retrieval-extended.jpg")} alt="Extended color and tone image retrieval comparison between adapted SigLIPv2, DINOv2, frozen SigLIPv2, and Lab histograms" width="1792" height="1395" loading="lazy" />
              <figcaption>Across photographs and artwork, adapted SigLIPv2 emphasizes tonal structure and palette while generic encoders remain more content-driven.</figcaption>
            </figure>
          </section>

          <section className="story-section citation-section" id="citation">
            <div className="eyebrow"><span>Citation</span></div>
            <h2>Use RefRetouch in your research.</h2>
            <div className="citation-layout">
              <div>
                <p>If this work is useful, please cite the ECCV 2026 paper.</p>
                <a className="text-link" href={asset("/refretouch-paper.pdf")}>Download the paper <span>↗</span></a>
              </div>
              <BibtexCopy value={bibtex} />
            </div>
          </section>

          <section className="story-section references-section" id="references">
            <div className="eyebrow"><span>References</span></div>
            <h2>Related work and benchmarks.</h2>
            <ol className="reference-list">
              {references.map((reference, index) => <li id={`ref-${index + 1}`} key={index}>{reference}</li>)}
            </ol>
          </section>
        </div>
      </div>

      <footer>
        <a className="brand" href="#top">RefRetouch</a>
        <p>Personalized Image Retouching without Test-time Fine-tuning</p>
        <p>ECCV 2026</p>
      </footer>
    </main>
  );
}
