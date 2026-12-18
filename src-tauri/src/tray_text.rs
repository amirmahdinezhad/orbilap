//! Retina menu-bar metrics with account initials on the left.
use tauri::image::Image;
use crate::settings::MenuBarStyle;

#[derive(Clone)]
pub struct Metric {
    pub label: Option<String>,
    /// None is unavailable; zero is a real empty limit.
    pub fraction: Option<f64>,
    /// Reset-time position, oriented like the used/remaining value.
    pub time_marker: Option<f64>,
    /// Fraction of the reset window still ahead, independent of usage display.
    pub reset_fraction: Option<f64>,
    pub color: [u8; 3],
}

#[derive(Clone)]
pub struct Label {
    pub text: String,
    pub provider: Option<String>,
    pub show_provider: bool,
    pub caption: Option<String>,
    pub color: [u8; 3],
    pub segments: Vec<(String, [u8; 3])>,
    pub metrics: Vec<Metric>,
}

pub fn provider_name(provider: Option<&str>) -> &str {
    match provider { Some("codex") => "Codex", Some("claude") => "Claude", Some("antigravity") => "Antigravity", _ => "Orbilap" }
}

fn provider_boundary(labels: &[Label], index: usize) -> bool {
    index > 0 && labels[index].provider.is_some() && labels[index - 1].provider.is_some()
        && labels[index].provider != labels[index - 1].provider
}

pub fn fallback_text(labels: &[Label]) -> String {
    let mut text = String::new();
    for (index, label) in labels.iter().enumerate() {
        if index > 0 { text.push_str(if provider_boundary(labels, index) { " | " } else { "  " }); }
        if label.show_provider { text.push_str(provider_name(label.provider.as_deref())); text.push(' '); }
        text.push_str(&label.text);
    }
    text
}

#[cfg(target_os = "macos")]
fn provider_mark(provider: Option<&str>) -> Option<Image<'static>> {
    let bytes: &[u8] = match provider? {
        "codex" => include_bytes!("../icons/provider-codex.png"),
        "claude" => include_bytes!("../icons/provider-claude.png"),
        "antigravity" => include_bytes!("../icons/provider-antigravity.png"),
        _ => return None,
    };
    Image::from_bytes(bytes).ok()
}

#[cfg(target_os = "macos")]
pub fn render(labels: &[Label], monochrome: bool, accent: [u8; 3], style: MenuBarStyle, show_app_logo: bool, template: bool) -> Option<Image<'static>> {
    use objc2::{rc::autoreleasepool, runtime::AnyObject, AnyThread};
    use objc2_app_kit::{
        NSBitmapFormat, NSBitmapImageRep, NSColor, NSDeviceRGBColorSpace, NSFont,
        NSFontWeightRegular, NSFontAttributeName, NSForegroundColorAttributeName, NSGraphicsContext, NSStringDrawing,
    };
    use objc2_foundation::{NSDictionary, NSPoint, NSString};
    autoreleasepool(|_| unsafe {
        // Keep an accessible tray target when every provider/limit is hidden.
        let show_app_logo = show_app_logo || labels.is_empty();
        let app_logo_space = if show_app_logo { 52u32 } else { 0 };
        let attrs = |size: f64, color: [u8; 3], tabular: bool| {
            let font = if tabular {
                NSFont::monospacedDigitSystemFontOfSize_weight(size, NSFontWeightRegular)
            } else {
                NSFont::systemFontOfSize(size)
            };
            let color = NSColor::colorWithSRGBRed_green_blue_alpha(
                f64::from(color[0]) / 255.0, f64::from(color[1]) / 255.0,
                f64::from(color[2]) / 255.0, 1.0,
            );
            NSDictionary::from_slices(
                &[NSFontAttributeName, NSForegroundColorAttributeName],
                &[&*font as &AnyObject, &*color as &AnyObject],
            )
        };
        let layouts: Vec<_> = labels.iter().map(|label| {
            let progress = style == MenuBarStyle::Progress && !label.metrics.is_empty();
            let timeline = style == MenuBarStyle::ResetTimeline
                && !label.metrics.is_empty() && label.metrics.len() == label.segments.len();
            let caption = label.caption.as_ref().filter(|s| !s.is_empty()).map(|s| NSString::from_str(s));
            let caption_attrs = attrs(25.0, if template || !label.segments.is_empty() { label.color } else if monochrome { accent } else { [170, 177, 185] }, false);
            let caption_width = caption.as_ref().map(|s| s.sizeWithAttributes(Some(&caption_attrs)).width).unwrap_or(0.0);
            let provider_space = if label.show_provider && provider_mark(label.provider.as_deref()).is_some() { 38.0 } else { 0.0 };
            let caption_space = provider_space + if caption.is_some() { caption_width.ceil() + 12.0 } else { 0.0 };
            let segments = if label.segments.is_empty() {
                vec![(label.text.clone(), if monochrome { accent } else { label.color })]
            } else { label.segments.clone() };
            let runs: Vec<_> = segments.iter().enumerate().map(|(index, (text, color))| {
                let text = NSString::from_str(if timeline { text.trim_start() } else { text });
                let attributes = attrs(25.0, *color, timeline);
                let text_width = text.sizeWithAttributes(Some(&attributes)).width;
                let width = if timeline {
                    let widest = label.metrics[index].label.as_ref()
                        .map_or_else(|| "100%".into(), |name| format!("{name} 100%"));
                    NSString::from_str(&widest).sizeWithAttributes(Some(&attributes)).width.ceil()
                } else {
                    text_width
                };
                (text, attributes, width, text_width)
            }).collect();
            let bar_label_size = if label.metrics.len() == 1 { 16.0 } else { 12.0 };
            let bar_labels: Vec<_> = label.metrics.iter().map(|metric| {
                // Dense stacks leave room for the bars by hiding labels.
                metric.label.as_ref().filter(|_| label.metrics.len() <= 3).map(|s| {
                    (NSString::from_str(&s.chars().take(8).collect::<String>()), attrs(bar_label_size, metric.color, false))
                })
            }).collect();
            let bar_label_width = bar_labels.iter().flatten().map(|(s, a)| s.sizeWithAttributes(Some(a)).width).fold(0.0, f64::max).ceil();
            let bar_label_space = if bar_label_width > 0.0 { bar_label_width + 8.0 } else { 0.0 };
            let content_width = if progress { bar_label_space + bar_width(label.metrics.len()) } else { runs.iter().map(|r| r.2).sum() };
            let timeline_gap = if timeline { 8.0 * (runs.len() - 1) as f64 } else { 0.0 };
            let width = (caption_space + content_width + timeline_gap).ceil() as u32 + 12;
            (runs, caption, caption_attrs, caption_space, progress, bar_labels, bar_label_space, width, timeline)
        }).collect();
        let separator_width = 20u32;
        let width = app_logo_space + layouts.iter().map(|layout| layout.7).sum::<u32>()
            + (0..labels.len()).filter(|&i| provider_boundary(labels, i)).count() as u32 * separator_width;
        let height = 36u32;
        let bitmap = NSBitmapImageRep::initWithBitmapDataPlanes_pixelsWide_pixelsHigh_bitsPerSample_samplesPerPixel_hasAlpha_isPlanar_colorSpaceName_bitmapFormat_bytesPerRow_bitsPerPixel(
            NSBitmapImageRep::alloc(), std::ptr::null_mut(), width as isize, height as isize, 8, 4, true, false, NSDeviceRGBColorSpace,
            NSBitmapFormat::empty(), (width*4) as isize, 32)?;
        let data = bitmap.bitmapData(); if data.is_null() { return None; }
        std::ptr::write_bytes(data, 0, (width * height * 4) as usize);
        let context = NSGraphicsContext::graphicsContextWithBitmapImageRep(&bitmap)?;
        NSGraphicsContext::saveGraphicsState_class(); NSGraphicsContext::setCurrentContext(Some(&context));
        let mut x = f64::from(app_logo_space) + 6.0;
        for (index, (label, layout)) in labels.iter().zip(&layouts).enumerate() {
            if provider_boundary(labels, index) {
                let pipe = NSString::from_str("|");
                let attributes = attrs(25.0, accent, false);
                let size = pipe.sizeWithAttributes(Some(&attributes));
                pipe.drawAtPoint_withAttributes(NSPoint::new(x - 6.0 + (f64::from(separator_width) - size.width) / 2.0, (36.0 - size.height) / 2.0), Some(&attributes));
                x += f64::from(separator_width);
            }
            let (runs, caption, caption_attrs, caption_space, progress, bar_labels, _, w, timeline) = layout;
            if let Some(caption) = caption {
                let size = caption.sizeWithAttributes(Some(caption_attrs));
                caption.drawAtPoint_withAttributes(NSPoint::new(x + if label.show_provider { 38.0 } else { 0.0 }, (36.0 - size.height) / 2.0), Some(caption_attrs));
            }
            let mut metric_x = x + caption_space;
            if *progress {
                let (row_height, gap, top) = bar_stack(label.metrics.len());
                for (index, item) in bar_labels.iter().enumerate() {
                    if let Some((text, attributes)) = item {
                        let size = text.sizeWithAttributes(Some(attributes));
                        let center = top + index as f64 * (row_height + gap) + row_height / 2.0;
                        text.drawAtPoint_withAttributes(NSPoint::new(metric_x, 36.0 - center - size.height / 2.0), Some(attributes));
                    }
                }
            } else {
                for (text, attributes, run_width, text_width) in runs {
                    let (offset, baseline, gap) = if *timeline {
                        ((run_width - text_width) / 2.0, 5.0, 8.0)
                    } else {
                        (0.0, 2.0, 0.0)
                    };
                    text.drawAtPoint_withAttributes(NSPoint::new(metric_x + offset, baseline), Some(attributes));
                    metric_x += run_width + gap;
                }
            }
            x += f64::from(*w);
        }
        NSGraphicsContext::restoreGraphicsState_class();
        let mut rgba = std::slice::from_raw_parts(data, (width * height * 4) as usize).to_vec();
        for pixel in rgba.chunks_exact_mut(4) {
            let alpha = u16::from(pixel[3]);
            if alpha > 0 { for channel in &mut pixel[..3] { *channel = (u16::from(*channel) * 255 / alpha).min(255) as u8; } }
        }
        if show_app_logo {
            let logo = crate::tray::render(accent);
            for y in 0..36u32 { for x in 0..46u32 {
                let source = ((y * 46 + x) * 4) as usize; let target = ((y * width + x) * 4) as usize;
                rgba[target..target + 3].copy_from_slice(&accent); rgba[target + 3] = logo.rgba()[source + 3];
            } }
        }
        let mut x = app_logo_space;
        for (index, (label, layout)) in labels.iter().zip(&layouts).enumerate() {
            if provider_boundary(labels, index) { x += separator_width; }
            if label.show_provider {
                if let Some(mark) = provider_mark(label.provider.as_deref()) {
                    for py in 0..mark.height() { for px in 0..mark.width() {
                        let source = ((py * mark.width() + px) * 4) as usize;
                        let target = (((py + 4) * width + x + 6 + px) * 4) as usize;
                        rgba[target..target + 3].copy_from_slice(&label.color);
                        rgba[target + 3] = mark.rgba()[source + 3];
                    } }
                }
            }
            if layout.4 {
                let bar_x = f64::from(x + 6) + layout.3 + layout.6;
                let (bar_height, gap, top) = bar_stack(label.metrics.len());
                let bar_width = bar_width(label.metrics.len());
                for (index, metric) in label.metrics.iter().enumerate() {
                    let y = top + index as f64 * (bar_height + gap);
                    rounded_bar(&mut rgba, width, bar_x, y, bar_width, bar_height, Some(metric.color), 55);
                    if let Some(fraction) = metric.fraction.filter(|v| v.is_finite()) {
                        rounded_bar(&mut rgba, width, bar_x, y, bar_width * fraction.clamp(0.0, 1.0), bar_height, Some(metric.color), 255);
                    } else {
                        rounded_bar(&mut rgba, width, bar_x + (bar_width - 8.0) / 2.0, y + (bar_height - 2.0) / 2.0, 8.0, 2.0, Some(metric.color), 220);
                    }
                    if let Some(position) = metric.time_marker.filter(|v| v.is_finite() && (0.0..=1.0).contains(v)) {
                        let center = (bar_x + bar_width * position).clamp(bar_x + 2.0, bar_x + bar_width - 2.0);
                        // Cut a transparent halo into the template so the tick
                        // remains distinct after AppKit applies a single tint.
                        let halo = (!template).then_some([245, 247, 250]);
                        let tick = if template { accent } else { [24, 26, 30] };
                        rounded_bar(&mut rgba, width, center - 2.0, y - 1.0, 4.0, bar_height + 2.0, halo, 245);
                        rounded_bar(&mut rgba, width, center - 1.0, y - 1.0, 2.0, bar_height + 2.0, Some(tick), 255);
                    }
                }
            }
            if layout.8 {
                let mut track_x = f64::from(x + 6) + layout.3;
                for (metric, run) in label.metrics.iter().zip(&layout.0) {
                    let track_width = run.2;
                    if let Some(left) = metric.reset_fraction {
                        rounded_bar(&mut rgba, width, track_x, 32.0, track_width, 2.0, Some(metric.color), 64);
                        rounded_bar(&mut rgba, width, track_x, 32.0, track_width * left, 2.0, Some(metric.color), 255);
                    }
                    track_x += track_width + 8.0;
                }
            }
            x += layout.7;
        }
        Some(Image::new_owned(rgba, width, height))
    })
}

/// Two selected limits occupy two rows, within the existing 18pt menu-bar height.
#[cfg(target_os = "macos")]
fn bar_stack(count: usize) -> (f64, f64, f64) {
    if count == 1 { return (22.0, 0.0, 7.0); }
    let count = count.max(1) as f64;
    let gap = if count <= 4.0 { 4.0 } else { 1.0 };
    let height = ((26.0 - (count - 1.0) * gap) / count).clamp(0.5, 10.0);
    (height, gap, (36.0 - count * height - (count - 1.0) * gap) / 2.0)
}

#[cfg(target_os = "macos")]
fn bar_width(count: usize) -> f64 { if count == 1 { 96.0 } else { 72.0 } }

/// Rounded coverage is composed in straight alpha, matching Tauri's image buffer.
#[cfg(target_os = "macos")]
#[allow(clippy::too_many_arguments)]
fn rounded_bar(rgba: &mut [u8], image_width: u32, x: f64, y: f64, width: f64, height: f64, color: Option<[u8; 3]>, alpha: u8) {
    if width <= 0.0 || height <= 0.0 { return; }
    let radius = (height / 2.0).min(width / 2.0);
    // Local coordinates keep the bounds ordered when the radius is half the
    // bar's size and its origin falls between pixels.
    let right_center = width - radius;
    let bottom_center = height - radius;
    for py in y.floor().max(0.0) as u32..(y + height).ceil().min(36.0) as u32 {
        for px in x.floor().max(0.0) as u32..(x + width).ceil().min(f64::from(image_width)) as u32 {
            let mut coverage = 0.0;
            for sy in [0.25, 0.75] { for sx in [0.25, 0.75] {
                let fx = f64::from(px) + sx - x;
                let fy = f64::from(py) + sy - y;
                if fx < 0.0 || fx > width || fy < 0.0 || fy > height { continue; }
                let cx = fx.clamp(radius, right_center);
                let cy = fy.clamp(radius, bottom_center);
                if (fx - cx).powi(2) + (fy - cy).powi(2) <= radius.powi(2) { coverage += 0.25; }
            } }
            let offset = ((py * image_width + px) * 4) as usize;
            let foreground = f64::from(alpha) / 255.0 * coverage;
            let Some(color) = color else {
                rgba[offset + 3] = (f64::from(rgba[offset + 3]) * (1.0 - foreground)).round() as u8;
                continue;
            };
            let background = f64::from(rgba[offset + 3]) / 255.0;
            let out = foreground + background * (1.0 - foreground);
            if out > 0.0 {
                for channel in 0..3 {
                    rgba[offset + channel] = ((f64::from(color[channel]) * foreground + f64::from(rgba[offset + channel]) * background * (1.0 - foreground)) / out).round() as u8;
                }
                rgba[offset + 3] = (out * 255.0).round() as u8;
            }
        }
    }
}

#[cfg(not(target_os = "macos"))]
pub fn render(_labels: &[Label], _monochrome: bool, _accent: [u8; 3], _style: MenuBarStyle, _show_app_logo: bool, _template: bool) -> Option<Image<'static>> { None }

#[cfg(all(test, target_os = "macos"))]
mod tests {
    use super::*;
    #[test]
    fn pipes_separate_providers_without_splitting_their_own_limits() {
        let color = [28; 3];
        let label = |provider: &str| Label { provider: Some(provider.into()), show_provider: false,
            text: "72%".into(), caption: None, color, segments: vec![("72%".into(), color)],
            metrics: vec![Metric { label: None, fraction: Some(0.72), time_marker: None, reset_fraction: Some(0.5), color }] };
        assert_eq!(fallback_text(&[]), "");
        assert_eq!(fallback_text(&[label("codex")]), "72%");
        assert_eq!(fallback_text(&[label("codex"), label("codex"), label("claude"), label("antigravity")]), "72%  72% | 72% | 72%");
        for style in [MenuBarStyle::Percentages, MenuBarStyle::Progress, MenuBarStyle::ResetTimeline] {
            let single = render(&[label("codex")], true, color, style, false, true).unwrap();
            let same = render(&[label("codex"), label("codex")], true, color, style, false, true).unwrap();
            let mixed = render(&[label("codex"), label("claude")], true, color, style, false, true).unwrap();
            assert_eq!(mixed.width(), same.width() + 20);
            let visible = (0..36).any(|y| (single.width()..single.width()+20).any(|x|
                mixed.rgba()[((y*mixed.width()+x)*4+3) as usize] > 0));
            assert!(visible, "separator must be painted for {style:?}");
        }
    }

    #[test]
    fn progress_renders_a_fractionally_positioned_reset_marker() {
        let color = [48, 184, 107];
        let label = Label {
            text: "5h 60%".into(),
            provider: None,
            show_provider: false,
            caption: None,
            color,
            segments: Vec::new(),
            metrics: vec![Metric {
                label: None,
                fraction: Some(0.6),
                time_marker: Some(0.58335),
                reset_fraction: None,
                color,
            }],
        };

        let image = render(&[label], false, color, MenuBarStyle::Progress, false, false)
            .expect("progress renderer");
        let marker_pixel = (18 * image.width() as usize + 62) * 4;
        assert_eq!(&image.rgba()[marker_pixel..marker_pixel + 4], &[24, 26, 30, 255]);
    }

    #[test]
    fn hiding_app_logo_removes_only_its_space_in_every_style_and_preserves_empty_fallback() {
        let color = [28, 28, 28];
        for style in [MenuBarStyle::Percentages, MenuBarStyle::Progress, MenuBarStyle::ResetTimeline] {
            for show_provider in [false, true] {
                let label = Label { provider: Some("claude".into()), show_provider,
                    text: "5h 72%".into(), caption: Some("AC".into()), color,
                    segments: vec![("5h 72%".into(), color)],
                    metrics: vec![Metric { label: Some("5h".into()), fraction: Some(0.72),
                        time_marker: Some(0.45), reset_fraction: Some(0.45), color }] };
                let labels = [label.clone(), label];
                let shown = render(&labels, true, color, style, true, false).unwrap();
                let hidden = render(&labels, true, color, style, false, false).unwrap();
                assert_eq!(shown.width(), hidden.width() + 52);
                assert_eq!(shown.height(), hidden.height());
                for y in 0..hidden.height() {
                    let from = ((y * shown.width() + 52) * 4) as usize;
                    let to = (y * hidden.width() * 4) as usize;
                    let count = (hidden.width() * 4) as usize;
                    assert_eq!(&shown.rgba()[from..from + count], &hidden.rgba()[to..to + count],
                        "hiding the app mark must preserve provider marks, initials and metrics");
                }
            }
            let fallback = render(&[], true, color, style, false, false).unwrap();
            assert_eq!(fallback.width(), 52);
            assert!(fallback.rgba().chunks_exact(4).any(|pixel| pixel[3] > 200));
        }
    }

    #[test]
    fn provider_marks_are_distinct_and_leave_space_for_all_metric_styles() {
        let color = [28,28,28];
        let marks: Vec<_> = ["codex","claude","antigravity"].into_iter().map(|provider| {
            let mark = provider_mark(Some(provider)).unwrap();
            assert_eq!((mark.width(),mark.height()), (28,28));
            assert!(mark.rgba().chunks_exact(4).any(|p| p[3] > 200));
            mark.rgba().chunks_exact(4).map(|p| p[3]).collect::<Vec<_>>()
        }).collect();
        assert_ne!(marks[0],marks[1]); assert_ne!(marks[1],marks[2]); assert_ne!(marks[0],marks[2]);
        for style in [MenuBarStyle::Percentages,MenuBarStyle::Progress,MenuBarStyle::ResetTimeline] {
            let mut label = Label { provider: Some("claude".into()), show_provider: false, text: "5h 72%".into(), caption: Some("EB".into()), color,
                segments: vec![("5h 72%".into(),color)], metrics: vec![Metric { label: Some("5h".into()), fraction: Some(0.72), time_marker: None, reset_fraction: Some(0.5), color }] };
            let plain = render(&[label.clone()],true,color,style, true, false).unwrap();
            label.show_provider = true;
            let marked = render(&[label.clone()],true,color,style, true, false).unwrap();
            assert_eq!(marked.width(), plain.width() + 38);
            for y in 0..36 { for x in 58..plain.width()-6 {
                let source = ((y*plain.width()+x)*4) as usize;
                let target = ((y*marked.width()+x+38)*4) as usize;
                assert_eq!(&plain.rgba()[source..source+4], &marked.rgba()[target..target+4], "the provider mark must not overlap initials or metrics");
            } }
        }
    }

    #[test]
    fn reset_timeline_keeps_width_and_draws_only_known_reset_times() {
        let color = [124, 108, 240];
        let mut label = Label { provider: None, show_provider: false,
            text: "68%".into(),
            caption: None,
            color,
            segments: vec![("68%".into(), color)],
            metrics: vec![Metric {
                label: None,
                fraction: Some(0.68),
                time_marker: Some(0.75),
                reset_fraction: Some(0.25),
                color,
            }],
        };
        let image = render(&[label.clone()], true, color, MenuBarStyle::ResetTimeline, true, false).unwrap();
        let alpha = |image: &Image<'_>, x| image.rgba()[((32 * image.width() + x) * 4 + 3) as usize];
        assert!(alpha(&image, 60) > 200, "the first quarter is filled");
        assert!(alpha(&image, 90) < 100, "the rest is only the track");

        // At the end of a reset window, the fill can be narrower than its height.
        let track_width = f64::from(image.width() - 52 - 12);
        label.metrics[0].reset_fraction = Some(1.0002 / track_width);
        let nearly_reset = render(&[label.clone()], true, color, MenuBarStyle::ResetTimeline, true, false).unwrap();
        assert!(alpha(&nearly_reset, 58) > alpha(&nearly_reset, 60));

        label.segments[0].0 = "100%".into();
        label.metrics[0].reset_fraction = None;
        let untimed = render(&[label], true, color, MenuBarStyle::ResetTimeline, true, false).unwrap();
        assert_eq!(image.width(), untimed.width());
        assert_eq!(alpha(&untimed, 60), 0);
    }

    #[test]
    fn reset_marker_is_drawn_on_every_progress_row_and_numeric_mode_is_unchanged() {
        for count in [1usize, 2, 3] {
            let metrics: Vec<_> = (0..count).map(|_| Metric { label: None, fraction: Some(0.25), time_marker: Some(0.5), reset_fraction: None, color: [0, 122, 255] }).collect();
            let mut label = Label { provider: None, show_provider: false, text: "25%".into(), caption: None, color: [0, 122, 255], segments: Vec::new(), metrics };
            let image = render(&[label.clone()], true, [0, 122, 255], MenuBarStyle::Progress, true, false).unwrap();
            let marker_x = 58 + (bar_width(count) / 2.0) as u32;
            let (height, gap, top) = bar_stack(count);
            for row in 0..count {
                let y = (top + row as f64 * (height + gap) + height / 2.0) as u32;
                let offset = ((y * image.width() + marker_x) * 4) as usize;
                assert_eq!(&image.rgba()[offset..offset + 4], &[24, 26, 30, 255]);
            }
            let numeric = render(&[label.clone()], true, [0, 122, 255], MenuBarStyle::Percentages, true, false).unwrap();
            for metric in &mut label.metrics { metric.time_marker = None; }
            assert_eq!(numeric.rgba(), render(&[label], true, [0, 122, 255], MenuBarStyle::Percentages, true, false).unwrap().rgba());
        }
    }

    #[test]
    fn native_single_and_stacked_progress_time_marker_preview() {
        for count in [1usize, 2, 3] {
            let label = Label { provider: None, show_provider: false, text: "70%".into(), caption: Some("EB".into()), color: [0, 122, 255], segments: Vec::new(),
                metrics: (0..count).map(|index| Metric { label: Some(if index == 0 { "5h" } else { "1w" }.into()), fraction: Some(0.7 - index as f64 * 0.2), time_marker: Some(0.45 + index as f64 * 0.1), reset_fraction: None, color: [0, 122, 255] }).collect() };
            let image = render(&[label], true, [0, 122, 255], MenuBarStyle::Progress, true, false).unwrap();
            if let Ok(path) = std::env::var("ORBILAP_TEST_TIME_MARKERS") {
                std::fs::write(format!("{path}-{count}.rgba"), image.rgba()).unwrap();
                std::fs::write(format!("{path}-{count}.json"), format!("[{},{}]", image.width(), image.height())).unwrap();
            }
        }
    }

    #[test]
    fn neither_percentages_nor_progress_draw_a_bottom_underline() {
        let label = Label { provider: None, show_provider: false, text: "5h 60%".into(), caption: Some("EB".into()), color: [0, 122, 255],
            segments: vec![("5h 60%".into(), [0, 122, 255])],
            metrics: vec![Metric { label: Some("5h".into()), fraction: Some(0.6), time_marker: None, reset_fraction: None, color: [0, 122, 255] }] };
        for style in [MenuBarStyle::Percentages, MenuBarStyle::Progress] {
            let image = render(&[label.clone()], true, [0, 122, 255], style, true, false).unwrap();
            for y in 34..36 { for x in 52..image.width() {
                let pixel = ((y * image.width() + x) * 4) as usize;
                assert_eq!(image.rgba()[pixel + 3], 0, "no active underline in either display style");
            } }
        }
    }

    #[test]
    fn initials_match_percentage_font_size() {
        let label = Label { provider: None, show_provider: false, text: "88%".into(), caption: Some("88".into()), color: [0, 122, 255],
            segments: vec![("88%".into(), [255, 69, 58])], metrics: Vec::new() };
        let image = render(&[label], true, [0, 122, 255], MenuBarStyle::Percentages, true, false).unwrap();
        let height = |color: [u8; 3]| {
            let rows: Vec<_> = image.rgba().chunks_exact(4).enumerate().filter_map(|(index, pixel)| {
                let x = index as u32 % image.width(); let y = index as u32 / image.width();
                (x >= 52 && pixel[3] > 128 && pixel[..3] == color).then_some(y)
            }).collect();
            rows.iter().max().unwrap() - rows.iter().min().unwrap() + 1
        };
        assert_eq!(height([0, 122, 255]), height([255, 69, 58]), "initials and percentage digits need the same native type size");
    }

    #[test]
    fn progress_limits_stack_vertically_single_limit_is_larger_and_missing_stays_distinct() {
        let mut label = Label { provider: None, show_provider: false, text: "5h 50%  1w 25%".into(), caption: None, color: [0, 122, 255],
            segments: Vec::new(), metrics: vec![
                Metric { label: None, fraction: Some(0.5), time_marker: None, reset_fraction: None, color: [0, 122, 255] },
                Metric { label: None, fraction: Some(0.25), time_marker: None, reset_fraction: None, color: [255, 159, 10] },
            ] };
        let image = render(&[label.clone()], true, [0, 122, 255], MenuBarStyle::Progress, true, false).unwrap();
        let pixel = |image: &Image<'_>, x: u32, y: u32| { let i = ((y * image.width() + x) * 4) as usize; image.rgba()[i..i+4].to_vec() };
        assert_eq!(image.height(), 36);
        assert_eq!(pixel(&image, 88, 11), [0, 122, 255, 255]);
        assert_eq!(pixel(&image, 68, 25), [255, 159, 10, 255]);
        assert!(pixel(&image, 88, 25)[3] < 100, "shorter second bar must not borrow the first fraction");
        label.metrics.pop();
        assert!(render(&[label.clone()], true, [0, 122, 255], MenuBarStyle::Progress, true, false).unwrap().width() > image.width());
        assert!(bar_stack(1).0 > bar_stack(2).0);
        label.metrics[0].fraction = Some(0.0);
        let empty = render(&[label.clone()], true, [0, 122, 255], MenuBarStyle::Progress, true, false).unwrap();
        label.metrics[0].fraction = None;
        let missing = render(&[label], true, [0, 122, 255], MenuBarStyle::Progress, true, false).unwrap();
        assert!(pixel(&empty, 106, 18)[3] < 100);
        assert!(pixel(&missing, 106, 18)[3] > 200, "unknown usage has an unavailable dash rather than a zero reading");
    }

    #[test]
    fn initials_are_left_of_metrics_in_both_display_styles() {
        let label = Label { provider: None, show_provider: false, text: "25%".into(), caption: Some("EB".into()), color: [0, 122, 255],
            segments: vec![("25%".into(), [255, 69, 58])],
            metrics: vec![Metric { label: None, fraction: Some(0.25), time_marker: None, reset_fraction: None, color: [255, 69, 58] }] };
        for style in [MenuBarStyle::Percentages, MenuBarStyle::Progress] {
            let image = render(&[label.clone()], true, [0, 122, 255], style, true, false).unwrap();
            let colored_x = |color: [u8; 3]| image.rgba().chunks_exact(4).enumerate().filter_map(|(i,p)| {
                let x = i as u32 % image.width();
                (x >= 52 && p[3] > 240 && p[..3] == color).then_some(x)
            }).collect::<Vec<_>>();
            let initials = colored_x([0, 122, 255]); let metrics = colored_x([255, 69, 58]);
            assert!(!initials.is_empty() && !metrics.is_empty());
            assert!(initials.iter().max().unwrap() < metrics.iter().min().unwrap(), "initials belong on the left, not below the metrics");
        }
    }

    #[test]
    fn native_progress_preview_with_two_selected_limits() {
        let label = Label { provider: None, show_provider: false, text: "5h 70%  1w 4%".into(), caption: Some("EB".into()), color: [0, 122, 255],
            segments: vec![("5h 70%".into(), [0, 122, 255]), ("  1w 4%".into(), [255, 69, 58])],
            metrics: vec![Metric { label: Some("5h".into()), fraction: Some(0.7), time_marker: None, reset_fraction: None, color: [0, 122, 255] }, Metric { label: Some("1w".into()), fraction: Some(0.04), time_marker: None, reset_fraction: None, color: [255, 69, 58] }] };
        for (suffix, style) in [("progress", MenuBarStyle::Progress), ("percentages", MenuBarStyle::Percentages)] {
            let image = render(&[label.clone()], true, [255, 69, 58], style, true, false).unwrap();
            if style == MenuBarStyle::Progress {
                let last_bar_pixel = ((34 * image.width() + image.width() - 10) * 4) as usize;
                assert_eq!(image.rgba()[last_bar_pixel + 3], 0, "active indicator must not create a third bar");
            }
            if let Ok(path) = std::env::var("ORBILAP_TEST_TRAY_STYLES") {
                std::fs::write(format!("{path}-{suffix}.rgba"), image.rgba()).unwrap();
                std::fs::write(format!("{path}-{suffix}.json"), format!("[{},{}]", image.width(), image.height())).unwrap();
            }
        }
    }

    #[test]
    fn accent_colors_monochrome_metrics_and_preserves_status_colors() {
        let accent = [124, 108, 240];
        let labels = [Label { provider: None, show_provider: false,
            text: "5h 60%".into(),
            caption: Some("Work".into()),
            color: [48, 184, 107],
           
            segments: Vec::new(), metrics: Vec::new(),
        }];
        for monochrome in [true, false] {
            let image = render(&labels, monochrome, accent, MenuBarStyle::Percentages, true, false).unwrap();
            let region_has = |color: [u8; 3], text: bool| {
                image.rgba().chunks_exact(4).enumerate().any(|(i, p)| {
                    let x = i as u32 % image.width();
                    let y = i as u32 / image.width();
                    p[3] > 240 && p[..3] == color && (if text { x >= 52 && y < 34 } else { x < 46 })
                })
            };
            assert!(region_has(accent, false), "logo must use the accent");
            assert!(region_has(if monochrome { accent } else { labels[0].color }, true));
            let bottom = ((34 * image.width() + 58) * 4) as usize;
            assert_eq!(image.rgba()[bottom + 3], 0, "menu-bar text has no underline");
        }
    }

    #[test]
    fn progress_row_labels_and_timeline_tracks_follow_per_metric_warning_colors() {
        let neutral = [28, 28, 28];
        let red = [255, 69, 58];
        let label = Label {
            provider: Some("antigravity".into()),
            show_provider: false,
            text: "Ge 5h 99%  Ge 1w 7%".into(),
            caption: None,
            color: neutral,
            segments: vec![("Ge 5h 99%".into(), neutral), ("  Ge 1w 7%".into(), red)],
            metrics: vec![
                Metric { label: Some("Ge 5h".into()), fraction: Some(0.99), time_marker: None, reset_fraction: Some(0.9), color: neutral },
                Metric { label: Some("Ge 1w".into()), fraction: Some(0.07), time_marker: None, reset_fraction: Some(0.3), color: red },
            ],
        };
        let progress = render(&[label.clone()], true, neutral, MenuBarStyle::Progress, false, false).unwrap();
        let row_has = |image: &Image<'_>, mut y_range: std::ops::Range<u32>, x_range: std::ops::Range<u32>, color: [u8; 3]| {
            y_range.any(|y| x_range.clone().any(|x| {
                let i = ((y * image.width() + x) * 4) as usize;
                image.rgba()[i + 3] > 200 && image.rgba()[i..i + 3] == color
            }))
        };
        // Row 0 ("Ge 5h") label on the left is neutral; row 1 ("Ge 1w") label on the left is red.
        let label_end = progress.width() - 78;
        assert!(row_has(&progress, 5..17, 0..label_end, neutral));
        assert!(!row_has(&progress, 5..17, 0..label_end, red));
        assert!(row_has(&progress, 19..31, 0..label_end, red));
        assert!(!row_has(&progress, 19..31, 0..label_end, neutral));

        let timeline = render(&[label], true, neutral, MenuBarStyle::ResetTimeline, false, false).unwrap();
        let mid = timeline.width() / 2;
        // Left run ("Ge 5h 99%") text and bottom timeline track stay neutral; right run ("Ge 1w 7%") is red.
        assert!(row_has(&timeline, 32..34, 0..mid, neutral));
        assert!(!row_has(&timeline, 32..34, 0..mid, red));
        assert!(row_has(&timeline, 32..34, mid..timeline.width(), red));
        assert!(!row_has(&timeline, 32..34, mid..timeline.width(), neutral));
    }

    #[test]
    fn system_font_percentages_render_to_a_transparent_retina_image() {
        let labels = vec![Label { provider: None, show_provider: false,
            text: "5h 60%".into(),
            caption: Some("Work".into()),
            color: [48, 184, 107],
           
            segments: Vec::new(), metrics: Vec::new(),
        }];
        let image = render(&labels, false, crate::tray::DEFAULT_ACCENT, MenuBarStyle::Percentages, true, false).expect("native text renderer");
        if let Ok(path) = std::env::var("ORBILAP_TEST_TRAY_RGBA") {
            std::fs::write(&path, image.rgba()).unwrap();
            std::fs::write(format!("{path}.json"), format!("[{},{}]", image.width(), image.height())).unwrap();
        }
        assert_eq!(image.height(), 36);
        assert!(image.width() > 100);
        let pixels: Vec<_> = image.rgba().chunks_exact(4).collect();
        assert!(pixels.iter().any(|p| p[3] == 0));
        assert!(pixels.iter().any(|p| p[1] > p[0] && p[3] > 0));
        assert!(pixels.iter().any(|p| p[3] > 128));
    }
}
