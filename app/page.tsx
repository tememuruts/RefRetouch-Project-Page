/* eslint-disable @next/next/no-img-element -- paper figures are static publication assets */
import type { Metadata } from "next";
import { BibtexCopy } from "./BibtexCopy";

const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";
const asset = (path: string) => `${basePath}${path}`;
const codeUrl = "https://github.com/tememuruts/RefRetouch";

export const metadata: Metadata = {
  title: "RefRetouch | Personalized Image Retouching",
  description:
    "RefRetouch adapts to a user's retouching preference from a few examples without test-time fine-tuning.",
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
  return (
    <a className="cite" href={`#ref-${n}`} aria-label={`Reference ${n}`}>
      [{n}]
    </a>
  );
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
        <nav aria-label="Page sections">
          <a href="#motivation">Motivation</a>
          <a href="#method">Method</a>
          <a href="#results">Results</a>
          <a href="#efficiency">Efficiency</a>
        </nav>
        <a className="top-paper" href={asset("/refretouch-paper.pdf")}>Paper ↗</a>
      </header>

      <section className="hero page-width">
        <p className="venue">ECCV 2026</p>
        <h1><span>RefRetouch</span><br />Personalized Image Retouching<br />without Test-time Fine-tuning</h1>
        <div className="authors">
          {authors.map(([name, mark]) => <span key={name}>{name}<sup>{mark}</sup></span>)}
        </div>
        <div className="affiliations">
          <span><sup>1</sup> Zhejiang University</span>
          <span><sup>2</sup> vivo BlueImage Lab</span>
          <span><sup>3</sup> Zhejiang Lab</span>
          <span><sup>†</sup> Corresponding authors</span>
        </div>
        <div className="actions">
          <a className="button primary" href={asset("/refretouch-paper.pdf")}>Paper</a>
          <a className="button" href={codeUrl}>Code <small>to be released</small></a>
          <a className="button" href="#citation">BibTeX</a>
        </div>
      </section>

      <figure className="teaser wide-width">
        <img src={asset("/media/teaser.jpg")} alt="Single-reference, multi-reference, and photorealistic style-transfer results from RefRetouch" width="2324" height="1687" fetchPriority="high" />
        <figcaption>RefRetouch personalizes retouching from one or multiple references without test-time fine-tuning, and also supports photorealistic style transfer out of the box.</figcaption>
      </figure>

      <section className="paper-section page-width" id="motivation">
        <div className="section-title">
          <p>Motivation</p>
          <h2>Image retouching is subjective.</h2>
        </div>
        <div className="two-columns body-copy">
          <p>
            Users have different retouching preferences. Prior methods such as
            AdaInt <Cite n={1} />, RSFNet <Cite n={2} />, and DiffRetouch <Cite n={3} />{" "}
            learn a fixed style from one or several experts&apos; paired data. A new user
            or style requires additional data and retraining.
          </p>
          <p>
            Personalized retouching should instead adapt to a user on the go from a
            few exemplars that show the user&apos;s preference: tuning-free image
            retouching personalization.
          </p>
        </div>

        <div className="requirements">
          <article><b>1</b><div><h3>Understand the preference</h3><p>Encode the retouching difference in the reference pairs as a retouching latent.</p></div></article>
          <article><b>2</b><div><h3>Apply it adaptively</h3><p>Select and combine the relevant preference exemplars for each new image.</p></div></article>
        </div>

        <div className="question-block">
          <p>
            Adobe Lightroom and Darktable mainly apply color and tone transformations.
            The main difference between input and retouched images is therefore in
            color and tone, including on MIT-Adobe FiveK <Cite n={4} /> and PPR10K <Cite n={5} />.
          </p>
          <h3>How can we encode this difference for tuning-free personalization?</h3>
        </div>
      </section>

      <section className="paper-section page-width" id="method">
        <div className="section-title">
          <p>Method · 01</p>
          <h2>Asymmetric auto-encoder</h2>
        </div>
        <div className="two-columns body-copy">
          <p>
            A LoRA-adapted Siamese SigLIPv2 encoder <Cite n={8} /> processes the
            original and retouched images and represents their color and tone
            transformation as a retouching latent.
          </p>
          <p>
            A lightweight conditional MLP maps each original RGB value to its
            retouched RGB value. Because this decoder operates only in color space,
            the latent must carry the retouching transformation rather than image content.
          </p>
        </div>
        <figure className="figure-panel architecture">
          <img src={asset("/media/architecture.jpg")} alt="Asymmetric auto-encoder and retrieval-augmented retouching architecture" width="2756" height="993" loading="lazy" />
          <figcaption>The asymmetric auto-encoder learns a retouching latent; RAR retrieves and aggregates relevant latents when multiple references are available.</figcaption>
        </figure>
      </section>

      <section className="paper-section page-width" id="results">
        <div className="section-title">
          <p>Results · Retouching latent</p>
          <h2>Does the latent encode the user&apos;s edit?</h2>
        </div>

        <div className="result-block">
          <div className="result-copy"><span>01</span><div><h3>Reconstruction</h3><p>RefRetouch reconstructs the paired target more faithfully than MSM <Cite n={6} /> on all three datasets.</p></div></div>
          <div className="table-wrap">
            <table>
              <thead><tr><th>Dataset</th><th>MSM</th><th>MSM retrained</th><th>RefRetouch</th></tr></thead>
              <tbody>
                <tr><td>VCIRB</td><td>27.28 / .900 / .099</td><td>29.61 / .923 / .069</td><td className="best">32.42 / .974 / .035</td></tr>
                <tr><td>MIT-FiveK</td><td>28.94 / .851 / .137</td><td>26.32 / .803 / .199</td><td className="best">32.95 / .972 / .028</td></tr>
                <tr><td>PPR10K-A</td><td>29.28 / .943 / .075</td><td>29.71 / .936 / .086</td><td className="best">34.14 / .984 / .019</td></tr>
              </tbody>
            </table>
            <p className="table-note">PSNR ↑ / SSIM ↑ / LPIPS ↓</p>
          </div>
        </div>

        <div className="result-block">
          <div className="result-copy"><span>02</span><div><h3>Single-reference personalization</h3><p>One reference latent transfers the retouching style to unseen images. On VCIRB, RefRetouch reaches 29.13 dB PSNR, compared with 24.35 dB for retrained MSM and 21.00 dB for StarEnhancer <Cite n={7} />.</p></div></div>
          <figure className="figure-panel">
            <img src={asset("/media/single-reference.jpg")} alt="Single-reference retouching results with references, queries, outputs, and targets" width="3373" height="1918" loading="lazy" />
          </figure>
        </div>

        <div className="result-block compact-result">
          <div className="result-copy"><span>03</span><div><h3>Design ablation</h3><p>Task adaptation, a color-space MLP, and additive conditioning give the strongest reconstruction.</p></div></div>
          <div className="metric-cards">
            <article><small>Adapted vs. frozen encoder</small><strong>32.40 <i>vs.</i> 23.41</strong><p>PSNR</p></article>
            <article><small>MLP vs. UNet decoder</small><strong>32.40 <i>vs.</i> 29.58</strong><p>PSNR</p></article>
            <article><small>Additive conditioning</small><strong>32.40</strong><p>31.93 AdaLN · 22.66 cross-attn</p></article>
          </div>
        </div>
      </section>

      <section className="paper-section page-width" id="rar">
        <div className="section-title">
          <p>Method · 02</p>
          <h2>Retrieval-augmented retouching</h2>
        </div>
        <div className="two-columns body-copy">
          <p>
            With multiple reference pairs, a user&apos;s preferred adjustment may vary
            with the image. Averaging every reference into one style ignores this
            content-dependent behavior.
          </p>
          <p>
            RAR retrieves the top-K reference inputs most similar to the query and
            forms a similarity-weighted combination of their retouching latents.
            The adapted SigLIPv2 features encode retouching-relevant color and tone,
            which makes them suitable for this retrieval.
          </p>
        </div>
        <figure className="figure-panel retrieval">
          <img src={asset("/media/retrieval.jpg")} alt="Retrieval comparison using adapted and frozen SigLIPv2 features" width="1412" height="377" loading="lazy" />
          <figcaption>The adapted encoder retrieves images with similar color and tone, while frozen SigLIPv2 retrieval is mainly semantic.</figcaption>
        </figure>

        <div className="paired-results">
          <div>
            <div className="result-copy"><span>01</span><div><h3>Multiple references</h3><p>On PPR10K-Groups, performance improves consistently as the number of references increases.</p></div></div>
            <div className="reference-growth">
              <div><small>1 reference</small><strong>22.51</strong></div>
              <div><small>3 references</small><strong>23.92</strong></div>
              <div className="active"><small>6 references</small><strong>25.27</strong></div>
            </div>
          </div>
          <figure className="figure-panel no-margin">
            <img src={asset("/media/multi-reference.jpg")} alt="Multi-reference PPR10K-Groups comparison" width="1120" height="1040" loading="lazy" />
          </figure>
        </div>

        <div className="result-block">
          <div className="result-copy"><span>02</span><div><h3>Standard benchmarks</h3><p>AdaInt and RSFNet are trained on each user&apos;s 100 references. RefRetouch uses the references at inference without user-specific training.</p></div></div>
          <div className="table-wrap">
            <table>
              <thead><tr><th>Dataset · 100 refs</th><th>MSM</th><th>AdaInt*</th><th>RSFNet*</th><th>RefRetouch</th></tr></thead>
              <tbody>
                <tr><td>MIT-FiveK</td><td>22.05 / .807</td><td>22.49 / .854</td><td>22.66 / .860</td><td className="best">23.34 / .920</td></tr>
                <tr><td>PPR10K</td><td>20.06 / .873</td><td className="best-soft">22.82 / .932</td><td>22.22 / .923</td><td className="best">22.47 / .942</td></tr>
              </tbody>
            </table>
            <p className="table-note">PSNR ↑ / SSIM ↑ · *user-specific training</p>
          </div>
        </div>

        <div className="result-block compact-result">
          <div className="result-copy"><span>03</span><div><h3>RAR ablation</h3><p>With 100 MIT-FiveK references, retrieving the five most relevant examples is better than combining all references.</p></div></div>
          <div className="topk">
            <div><span>Top-1</span><i style={{ width: "68%" }} /><b>21.94</b></div>
            <div><span>Top-3</span><i style={{ width: "87%" }} /><b>23.34</b></div>
            <div className="selected"><span>Top-5</span><i style={{ width: "94%" }} /><b>23.82</b></div>
            <div><span>All</span><i style={{ width: "68%" }} /><b>21.94</b></div>
          </div>
        </div>
      </section>

      <section className="paper-section page-width" id="efficiency">
        <div className="section-title">
          <p>Efficiency and application</p>
          <h2>Fast retouching and color-tone retrieval</h2>
        </div>
        <div className="two-columns feature-columns">
          <article className="feature-card">
            <h3>MLP to 3D-LUT</h3>
            <p>The global pixel-wise MLP is a deterministic RGB-to-RGB function for a fixed latent. Evaluating it on a regular RGB grid converts it into a 3D-LUT.</p>
            <div className="efficiency-grid">
              <div><strong>1.72 ms</strong><small>latency at 1024²</small></div>
              <div><strong>622.7</strong><small>images/s at 1024²</small></div>
              <div><strong>1.98 GB</strong><small>peak memory at 1024²</small></div>
              <div><strong>25.28 dB</strong><small>PPR10K-Groups · LUT</small></div>
            </div>
            <p className="note">MLP: 43.21 ms, 23.0 images/s, 6.93 GB, and 25.27 dB. The LUT provides the speedup with negligible quality difference.</p>
          </article>
          <article className="feature-card retrieval-app">
            <h3>Color-and-tone retrieval</h3>
            <p>The adapted encoder can retrieve images by color and tone, which can support dataset preparation and image organization.</p>
            <img src={asset("/media/retrieval-extended.jpg")} alt="Color-and-tone image retrieval using the adapted RefRetouch encoder" width="2138" height="1803" loading="lazy" />
          </article>
        </div>
      </section>

      <section className="paper-section page-width citation" id="citation">
        <div className="section-title"><p>Citation</p><h2>RefRetouch</h2></div>
        <div className="citation-grid">
          <div className="citation-links">
            <a className="button primary" href={asset("/refretouch-paper.pdf")}>Download paper</a>
            <a className="button" href={codeUrl}>Source code · to be released</a>
          </div>
          <BibtexCopy value={bibtex} />
        </div>
      </section>

      <section className="paper-section page-width references" id="references">
        <div className="section-title"><p>References</p><h2>Related work and benchmarks</h2></div>
        <ol>
          {references.map((reference, index) => <li id={`ref-${index + 1}`} key={index}>{reference}</li>)}
        </ol>
      </section>

      <footer>
        <a className="brand" href="#top">RefRetouch</a>
        <p>ECCV 2026</p>
      </footer>
    </main>
  );
}
