import { Component, Input, OnChanges } from '@angular/core';
import { CommonModule } from '@angular/common';
import Chart from 'chart.js/auto';
import annotationPlugin from 'chartjs-plugin-annotation';
import 'chartjs-adapter-date-fns';
import { fr } from 'date-fns/locale';
import { PrimeNgModule } from '../../primeng/primeng.module';
import { CandidatureDto, STATUT_LABELS } from '../../../core/models/candidature.model';

Chart.register(annotationPlugin);

const STATUT_COLOR: Record<string, string> = {
  ACCEPTEE: '#1f8a44',
  AFFECTEE: '#2e6da4',
  EN_ATTENTE: '#f5b942',
  EN_COURS_TRAITEMENT: '#3ea3c4',
};

@Component({
  selector: 'app-gantt-chart',
  standalone: true,
  imports: [CommonModule, PrimeNgModule],
  templateUrl: './gantt-chart.html',
  styleUrls: ['./gantt-chart.scss']
})
export class GanttChartComponent implements OnChanges {
  @Input() candidatures: CandidatureDto[] = [];
  @Input() includeEnAttente = false;
  @Input() compact = false;
  @Input() emptyLabel = 'Aucun stage planifié pour le moment.';

  chartData: any;
  chartOptions: any;
  hasData = false;

  ngOnChanges(): void {
    const statutsInclus = this.includeEnAttente
      ? ['ACCEPTEE', 'AFFECTEE', 'EN_ATTENTE', 'EN_COURS_TRAITEMENT']
      : ['ACCEPTEE', 'AFFECTEE'];

    const rows = (this.candidatures || [])
      .filter(c => statutsInclus.includes(c.statut))
      .sort((a, b) => a.dateDebutSouhaitee.localeCompare(b.dateDebutSouhaitee))
      .slice(0, this.compact ? 8 : 100);

    this.hasData = rows.length > 0;
    if (!this.hasData) {
      this.chartData = null;
      return;
    }

    const labels = rows.map(c => `${c.candidatPrenom} ${c.candidatNom} — ${c.etablissement}`);
    const starts = rows.map(c => new Date(c.dateDebutSouhaitee).getTime());
    const ends = rows.map(c => new Date(c.dateFinSouhaitee).getTime());
    const data = rows.map((c, i) => ({ x: [starts[i], ends[i]], y: labels[i] }));
    const backgroundColor = rows.map(c => STATUT_COLOR[c.statut] ?? '#9aa5a0');

    this.chartData = {
      labels,
      datasets: [{
        data,
        backgroundColor,
        borderRadius: 4,
        barThickness: this.compact ? 14 : 20,
      }]
    };

    const today = new Date();
    today.setHours(0, 0, 0, 0);

    const rangeStart = Math.min(...starts, today.getTime());
    const rangeEnd = Math.max(...ends, today.getTime());
    const padding = Math.max((rangeEnd - rangeStart) * 0.1, 7 * 24 * 60 * 60 * 1000);

    this.chartOptions = {
      indexAxis: 'y',
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: { display: false },
        tooltip: {
          callbacks: {
            title: (items: any[]) => (items[0]?.raw?.y ?? ''),
            label: (ctx: any) => {
              const c = rows[ctx.dataIndex];
              const label = STATUT_LABELS[c.statut] || c.statut;
              const lines = [`📅 ${c.dateDebutSouhaitee} → ${c.dateFinSouhaitee} (${label})`];
              if (c.serviceNom) {
                lines.push(`🏢 Service : ${c.serviceNom}${c.responsableServiceNom ? ` — Resp. ${c.responsableServiceNom}` : ''}`);
              }
              if (c.encadrantNom) {
                lines.push(`🎓 Encadrant : ${c.encadrantNom}`);
              }
              return lines;
            }
          }
        },
        annotation: {
          annotations: {
            today: {
              type: 'line',
              xMin: today.getTime(),
              xMax: today.getTime(),
              borderColor: '#c62828',
              borderWidth: 2,
              borderDash: [6, 4],
              label: {
                display: true,
                content: 'Aujourd\'hui',
                position: 'start',
                backgroundColor: '#c62828',
                font: { size: 10 }
              }
            }
          }
        }
      },
      scales: {
        x: {
          type: 'time',
          adapters: { date: { locale: fr } },
          time: { unit: this.compact ? 'month' : 'week', tooltipFormat: 'dd/MM/yyyy' },
          min: rangeStart - padding,
          max: rangeEnd + padding,
        },
        y: {
          type: 'category',
          labels,
          offset: true,
          ticks: { autoSkip: false, font: { size: this.compact ? 11 : 12 } }
        }
      }
    };
  }
}
