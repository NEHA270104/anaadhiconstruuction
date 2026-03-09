import { useState } from 'react';
import { Link } from 'react-router-dom';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faCalculator } from '@fortawesome/free-solid-svg-icons';
import AnimatedSection from '../AnimatedSection';
import SectionHeading from '../SectionHeading';

const CostCalculator = () => {
  const [plotArea, setPlotArea] = useState('');
  const [floors, setFloors] = useState('1');
  const [type, setType] = useState('residential');
  const [cost, setCost] = useState<number | null>(null);

  const rates: Record<string, number> = {
    residential: 1800,
    commercial: 2200,
    industrial: 1500,
  };

  const calculate = () => {
    const area = parseFloat(plotArea);
    if (!area || area <= 0) return;
    const f = parseInt(floors) || 1;
    const rate = rates[type] || 1800;
    setCost(area * f * rate);
  };

  const inputClass = "w-full px-4 py-3 rounded-lg bg-card border border-border text-foreground font-body text-sm focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all";

  return (
    <section className="section-padding bg-background">
      <SectionHeading
        title="Construction Cost Calculator"
        subtitle="Get an instant estimate for your construction project."
      />
      <AnimatedSection className="max-w-xl mx-auto">
        <div className="glass-card-solid p-8">
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-body font-medium text-foreground mb-1">Plot Area (sq ft)</label>
              <input
                type="number"
                value={plotArea}
                onChange={(e) => setPlotArea(e.target.value)}
                placeholder="e.g. 1200"
                className={inputClass}
              />
            </div>
            <div>
              <label className="block text-sm font-body font-medium text-foreground mb-1">Number of Floors</label>
              <select value={floors} onChange={(e) => setFloors(e.target.value)} className={inputClass}>
                {[1, 2, 3, 4, 5].map((n) => (
                  <option key={n} value={n}>{n}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-sm font-body font-medium text-foreground mb-1">Construction Type</label>
              <select value={type} onChange={(e) => setType(e.target.value)} className={inputClass}>
                <option value="residential">Residential</option>
                <option value="commercial">Commercial</option>
                <option value="industrial">Industrial</option>
              </select>
            </div>
            <button
              onClick={calculate}
              className="w-full py-3 gold-gradient text-primary-foreground font-body font-semibold rounded-lg hover:opacity-90 transition-opacity text-sm tracking-wide flex items-center justify-center gap-2"
            >
              <FontAwesomeIcon icon={faCalculator} />
              Calculate Estimate
            </button>
          </div>

          {cost !== null && (
            <div className="mt-6 p-5 rounded-lg bg-primary/10 border border-primary/20 text-center">
              <p className="text-sm font-body text-muted-foreground mb-1">Estimated Construction Cost</p>
              <p className="text-3xl font-heading font-bold gold-gradient-text">
                ₹{cost.toLocaleString('en-IN')}
              </p>
              <p className="text-xs text-muted-foreground mt-2 font-body">*Approximate estimate. Actual cost may vary.</p>
            </div>
          )}

          <div className="text-center mt-6">
            <Link
              to="/contact"
              className="text-primary font-body font-medium text-sm hover:underline"
            >
              Contact Us For Detailed Quote →
            </Link>
          </div>
        </div>
      </AnimatedSection>
    </section>
  );
};

export default CostCalculator;
