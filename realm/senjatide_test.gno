package senjatide

import "testing"

func TestMedianAndOutlier(cur realm, t *testing.T) {
	Submit(cross(cur), "Kali Senja", "a", 42)
	Submit(cross(cur), "Kali Senja", "b", 44)
	got := Submit(cross(cur), "Kali Senja", "c", 400)
	if got != "43|WASPADA|2|1" {
		t.Fatalf("got %q want 43|WASPADA|2|1", got)
	}
}

func TestUpdateReplaces(cur realm, t *testing.T) {
	Submit(cross(cur), "Sungai B", "a", 10)
	got := Submit(cross(cur), "Sungai B", "a", 120)
	if got != "120|AWAS|1|0" {
		t.Fatalf("got %q want 120|AWAS|1|0", got)
	}
}

func TestEmptyAndRender(t *testing.T) {
	if Status("nowhere") != "no reports" {
		t.Fatalf("empty station must say no reports")
	}
	if Render("") == "" {
		t.Fatalf("render must not be empty")
	}
}
