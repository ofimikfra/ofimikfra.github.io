export default function PixelCircle() {
      return (
            <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 z-0 overflow-hidden lg:fixed"
            >
                  <div className="absolute right-0 top-0 translate-x-1/4 -translate-y-1/2 2xl:right-[calc((100vw-1900px)/2)]">
                        <svg
                              width="950"
                              height="950"
                              viewBox="0 0 64 64"
                              shapeRendering="crispEdges"
                        >
                              {Array.from({ length: 64 }, (_, y) =>
                                    Array.from({ length: 64 }, (_, x) => {
                                          const dx = x - 31.5;
                                          const dy = y - 31.5;

                                          return dx * dx + dy * dy <= 1024 ? (
                                                <rect
                                                      key={`${x}-${y}`}
                                                      x={x}
                                                      y={y}
                                                      width="1"
                                                      height="1"
                                                      fill="var(--color-purple-light)"
                                                />
                                          ) : null;
                                    }),
                              )}
                        </svg>
                  </div>
            </div>
      );
}
