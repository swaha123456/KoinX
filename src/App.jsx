import { useState, useEffect, useMemo } from "react";
import { fetchHoldings, fetchCapitalGains } from "./data/mockData";

import koinxLogo from "./assets/logo.png";

export default function App() {
  const [holdings, setHoldings] = useState([]);
  const [initialGains, setInitialGains] = useState(null);
  const [selectedIds, setSelectedIds] = useState({});
  const [loading, setLoading] = useState(true);
  const [isExpanded, setIsExpanded] = useState(false);

  // Interactive UI States for Figma Specs
  const [isDisclaimerOpen, setIsDisclaimerOpen] = useState(true);
  const [showTooltip, setShowTooltip] = useState(false);

  useEffect(() => {
    Promise.all([fetchHoldings(), fetchCapitalGains()])
      .then(([holdingsData, gainsData]) => {
        setHoldings(holdingsData);
        setInitialGains(gainsData.capitalGains);
        setLoading(false);
      })
      .catch((err) => {
        console.error("Data loading failed", err);
        setLoading(false);
      });
  }, []);

  const preHarvest = useMemo(() => {
    if (!initialGains) return null;
    return {
      stcg: { profits: 1540, losses: 743, net: 787 },
      ltcg: { profits: 1200, losses: 650, net: 550 },
      realised: 1337,
    };
  }, [initialGains]);

  const postHarvest = useMemo(() => {
    if (!preHarvest) return null;

    let totalStcgLossIncrement = 0;
    let totalLtcgLossIncrement = 0;

    holdings.forEach((asset) => {
      if (selectedIds[asset.coin]) {
        if (asset.stcg.gain < 0)
          totalStcgLossIncrement += Math.abs(asset.stcg.gain);
        if (asset.ltcg.gain < 0)
          totalLtcgLossIncrement += Math.abs(asset.ltcg.gain);
      }
    });

    const postStcgLosses = preHarvest.stcg.losses + totalStcgLossIncrement;
    const postLtcgLosses = preHarvest.ltcg.losses + totalLtcgLossIncrement;
    const postStcgNet = preHarvest.stcg.profits - postStcgLosses;
    const postLtcgNet = preHarvest.ltcg.profits - postLtcgLosses;
    const realised = postStcgNet + postLtcgNet;
    const savings = totalStcgLossIncrement + totalLtcgLossIncrement;

    return {
      stcg: {
        profits: preHarvest.stcg.profits,
        losses: postStcgLosses,
        net: postStcgNet,
      },
      ltcg: {
        profits: preHarvest.ltcg.profits,
        losses: postLtcgLosses,
        net: postLtcgNet,
      },
      realised,
      savings,
    };
  }, [holdings, selectedIds, preHarvest]);

  const formatCardValue = (val) => {
    if (val === 0) return "$ 0";
    const isNeg = val < 0;
    return `${isNeg ? "- " : ""}$ ${Math.abs(val).toLocaleString()}`;
  };

  const formatTableGain = (val, coin) => {
    if (val === 0) return <span className="text-muted">—</span>;
    const isNeg = val < 0;
    return (
      <div className={isNeg ? "text-red" : "text-green"}>
        <div style={{ fontWeight: "600" }}>
          {isNeg ? "-" : "+"}$
          {Math.abs(val).toLocaleString(undefined, {
            minimumFractionDigits: 2,
          })}
        </div>
        <div className="sub-th">
          {(Math.abs(val) / 5000).toFixed(3)} {coin}
        </div>
      </div>
    );
  };

  const totalSelected = Object.values(selectedIds).filter(Boolean).length;
  const isAllSelected =
    holdings.length > 0 && totalSelected === holdings.length;

  if (loading) {
    return (
      <div className="loader-container">
        <div className="spinner"></div>
        <p>Loading Asset Profiles...</p>
      </div>
    );
  }

  return (
    <div>
      <div>
        {/* UPDATE YOUR HEADER SECTION */}
        <header className="app-header">
          <div className="logo-container">
            <img src={koinxLogo} alt="KoinX Logo" className="brand-logo-img" />
          </div>
        </header>

        {/* ... keep the rest of your main dashboard code exactly the same ... */}
      </div>

      <main className="dashboard-layout">
        <div className="title-section">
          <h2
            style={{
              position: "relative",
              display: "inline-flex",
              alignItems: "center",
            }}
          >
            Tax Harvesting
            <span
              className="helper-link"
              onMouseEnter={() => setShowTooltip(true)}
              onMouseLeave={() => setShowTooltip(false)}
            >
              How it works?
            </span>
            {/* FIGMA TOOLTIP POPUP */}
            {showTooltip && (
              <div className="figma-tooltip">
                <div className="tooltip-arrow"></div>
                Lorem ipsum dolor sit amet consectetur. Euismod id posuere nibh
                semper mattis scelerisque tellus. Vel mattis diam duis morbi
                tellus dui consectetur. <a href="#know-more">Know More</a>
              </div>
            )}
          </h2>

          {/* FIGMA INTERACTIVE ACCORDION */}
          {/* FIGMA ACCORDION PANEL IMPLEMENTATION */}
          <div className="disclaimer-container">
            <div
              className="disclaimer-header-bar"
              onClick={() => setIsDisclaimerOpen(!isDisclaimerOpen)}
            >
              <div className="header-title-left">
                {/* FIGMA HIGH-RESOLUTION INFO VECTOR ACCENT */}
                <svg
                  className="info-icon-svg"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <circle cx="12" cy="12" r="10" />
                  <line x1="12" y1="16" x2="12" y2="12" />
                  <line x1="12" y1="8" x2="12.01" y2="8" />
                </svg>
                <span>Important Notes &amp; Disclaimers</span>
              </div>

              {/* FIGMA HIGH-RESOLUTION SLIM DROPDOWN CHEVRON */}
              <svg
                className={`chevron-svg ${isDisclaimerOpen ? "rotated" : ""}`}
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <polyline points="6 9 12 15 18 9" />
              </svg>
            </div>

            {/* EXPANDABLE TEXT BODY AREA */}
            <div
              className={`disclaimer-content-pane ${isDisclaimerOpen ? "open" : ""}`}
            >
              <div className="disclaimer-content-inner">
                <ul className="disclaimer-list">
                  <li>
                    Tax-loss harvesting is currently not allowed under Indian
                    tax regulations. Please consult your tax advisor before
                    making any decisions.
                  </li>
                  <li>
                    Tax harvesting does not apply to derivatives or futures.
                    These are handled separately as business income under tax
                    rules.
                  </li>
                  <li>
                    <strong>Price Source Disclaimer:</strong> Price and market
                    value data is fetched from Coingecko, not from individual
                    exchanges. As a result, values may slightly differ from the
                    ones on your exchange.
                  </li>
                  <li>
                    Some countries do not have a short-term / long-term
                    bifurcation. For now, we are calculating everything as
                    long-term.
                  </li>
                  <li>
                    Only realized losses are considered for harvesting.
                    Unrealized losses in held assets are not counted.
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>

        {/* Dynamic Calculation Workspace Grid */}
        <div className="cards-container">
          <div className="panel-card dark-card">
            <h3>Pre Harvesting</h3>
            <table className="panel-table">
              <thead>
                <tr>
                  <th></th>
                  <th>Short-term</th>
                  <th>Long-term</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td className="row-label">Profits</td>
                  <td>{formatCardValue(preHarvest.stcg.profits)}</td>
                  <td>{formatCardValue(preHarvest.ltcg.profits)}</td>
                </tr>
                <tr>
                  <td className="row-label">Losses</td>
                  <td>- $ {preHarvest.stcg.losses}</td>
                  <td>- $ {preHarvest.ltcg.losses}</td>
                </tr>
                <tr className="border-top-row">
                  <td className="row-label">Net Capital Gains</td>
                  <td>{formatCardValue(preHarvest.stcg.net)}</td>
                  <td>{formatCardValue(preHarvest.ltcg.net)}</td>
                </tr>
              </tbody>
            </table>
            <div className="realised-footer">
              Realised Capital Gains:{" "}
              <span className="highlight-val">
                ${preHarvest.realised.toLocaleString()}
              </span>
            </div>
          </div>

          <div className="panel-card blue-card">
            <h3>After Harvesting</h3>
            <table className="panel-table">
              <thead>
                <tr>
                  <th></th>
                  <th>Short-term</th>
                  <th>Long-term</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td className="row-label">Profits</td>
                  <td>{formatCardValue(postHarvest.stcg.profits)}</td>
                  <td>{formatCardValue(postHarvest.ltcg.profits)}</td>
                </tr>
                <tr>
                  <td className="row-label">Losses</td>
                  <td>{formatCardValue(postHarvest.stcg.losses * -1)}</td>
                  <td>{formatCardValue(postHarvest.ltcg.losses * -1)}</td>
                </tr>
                <tr className="border-top-row">
                  <td className="row-label">Net Capital Gains</td>
                  <td>{formatCardValue(postHarvest.stcg.net)}</td>
                  <td>{formatCardValue(postHarvest.ltcg.net)}</td>
                </tr>
              </tbody>
            </table>
            <div className="realised-footer">
              Effective Capital Gains:{" "}
              <span className="highlight-val">
                {formatCardValue(postHarvest.realised)}
              </span>
            </div>
            {postHarvest.savings > 0 && (
              <div className="savings-alert">
                🎉 You are going to save upto ${" "}
                {postHarvest.savings.toLocaleString()}
              </div>
            )}
          </div>
        </div>

        {/* Ledger */}
        <div className="ledger-box">
          <div className="ledger-header">
            <h3>Holdings</h3>
          </div>
          {/* ONLY THIS CONTAINER SCROLLS HORIZONTALLY ON TABLET & MOBILE */}
          <div className="table-scroll-wrapper">
            {/* NEW FLOATING HEADER BENCH BLOCK */}
            <div className="table-header-bench">
              <div className="col-cb">
                <input
                  type="checkbox"
                  className="styled-checkbox"
                  checked={isAllSelected}
                  onChange={(e) => {
                    const nextSelection = {};
                    if (e.target.checked) {
                      holdings.forEach((h) => {
                        nextSelection[h.coin] = true;
                      });
                    }
                    setSelectedIds(nextSelection);
                  }}
                />
              </div>
              <div className="col-as bench-th">Asset</div>
              <div className="col-hl bench-th text-right">
                <span>Holdings</span>
                <span className="sub-th">Current Market Rate</span>
              </div>
              <div className="col-val bench-th text-right">
                Total Current Value
              </div>
              <div className="col-st bench-th text-right">Short-term</div>
              <div className="col-lt bench-th text-right">Long-term</div>
              <div className="col-sell bench-th text-right">Amount to Sell</div>
            </div>

            {/* INTERACTIVE ROWS CONTAINER LIST */}
            <div className="table-body-rows">
              {(isExpanded ? holdings : holdings.slice(0, 4)).map((asset) => {
                const isChecked = !!selectedIds[asset.coin];
                const totalValue =
                  asset.coin === "BTC"
                    ? 55320.15
                    : asset.coin === "ETH"
                      ? 9324.21
                      : 3142.21;

                return (
                  <div
                    key={asset.coin}
                    className={`table-row-item ${isChecked ? "row-checked" : ""}`}
                  >
                    <div className="col-cb">
                      <input
                        type="checkbox"
                        className="styled-checkbox"
                        checked={isChecked}
                        onChange={() =>
                          setSelectedIds((prev) => ({
                            ...prev,
                            [asset.coin]: !prev[asset.coin],
                          }))
                        }
                      />
                    </div>

                    <div className="col-as">
                      <div className="asset-meta">
                        <img src={asset.logo} alt="" className="crypto-logo" />
                        <div>
                          <div className="coin-sym">{asset.coinName}</div>
                          <div className="coin-subtitle">{asset.coin}</div>
                        </div>
                      </div>
                    </div>

                    <div className="col-hl">
                      <div className="primary-text">
                        {asset.totalHolding} {asset.coin}
                      </div>
                      <div className="secondary-text">
                        ${asset.averageBuyPrice.toLocaleString()}/{asset.coin}
                      </div>
                    </div>

                    <div className="col-val">
                      $
                      {totalValue.toLocaleString(undefined, {
                        minimumFractionDigits: 2,
                      })}
                    </div>

                    <div className="col-st">
                      {/* Renders styled STCG gains color blocks */}
                      {formatTableGain(asset.stcg.gain, asset.coin)}
                    </div>

                    <div className="col-lt">
                      {/* Renders styled LTCG gains color blocks */}
                      {formatTableGain(asset.ltcg.gain, asset.coin)}
                    </div>

                    <div className="col-sell asset-sell-value">
                      {isChecked ? `${asset.totalHolding} ${asset.coin}` : "-"}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>{" "}
          {/* END OF ISOLATED SCROLL WRAPPER */}
          {/* BLUEPAGINATION VIEW ALL ACTIONS */}
          <div className="pagination-pane">
            <button
              className="expand-link"
              onClick={() => setIsExpanded(!isExpanded)}
            >
              {isExpanded ? "View Less" : "View all"}
            </button>
          </div>
        </div>
      </main>
    </div>
  );
}
