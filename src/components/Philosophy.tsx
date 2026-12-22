import Reveal from "./Reveal";
import { principles } from "../data";

export default function Philosophy() {
  return (
    <section className="section" id="philosophy" style={{ paddingTop: 0 }}>
      <div className="container">
        <Reveal className="center">
          <span className="eyebrow">The engineer behind the code</span>
          <h2 className="section-title">
            A short note on
            <br />
            my <span className="sub">engineering</span> philosophy
          </h2>
        </Reveal>

        <Reveal>
          <div className="philo">
            <div className="philo-copy">
              {principles.map((p, i) => (
                <div className="principle" key={p.title}>
                  <span>0{i + 1}</span>
                  <div>
                    <h4>{p.title}</h4>
                    <p>{p.body}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="philo-code">
              <div className="code-card">
                <div className="code-head">
                  <i /><i /><i />
                  <span>createApiClient.ts</span>
                </div>
                <pre>
{`    `}<span className="c">{"// simplified illustration"}</span>{`
`}<span className="k">export function</span>{` createApiClient(cfg) {
  `}<span className="k">const</span>{` api = axios.create({
    baseURL: cfg.baseURL,
    withCredentials: `}<span className="k">true</span>{`,
  });

  api.interceptors.request.use((req) => {
    `}<span className="c">{"// keep multipart boundaries intact"}</span>{`
    `}<span className="k">if</span>{` (req.data `}<span className="k">instanceof</span>{` FormData)
      delete req.headers["Content-Type"];
    `}<span className="k">return</span>{` req;
  });

  `}<span className="k">return</span>{` api;
}`}
                </pre>
              </div>
              <p className="philo-note">Shortened sketch of the shared client pattern, not the production source.</p>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
